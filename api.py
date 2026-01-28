#TEST MODEL
import torch
from torch.utils.data import DataLoader
from dataset import Mydata
from mymodel import CustomFasterRCNN_Train, CustomFasterRCNN_TestValid
import torch.nn as nn
from tqdm import tqdm
from pprint import pprint
import numpy as np
import cv2 as cv
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
from torchmetrics.detection.mean_ap import MeanAveragePrecision
from PIL import Image
from torchvision.transforms import Compose, transforms
from facenet_pytorch import InceptionResnetV1
from fastapi import FastAPI, UploadFile, File
import uvicorn


app = FastAPI()

model = CustomFasterRCNN_TestValid()

state_dict = torch.load(
    "modelfas.pth",
    map_location=torch.device("cpu")
)

model.load_state_dict(state_dict)

# img = cv.imread('iu.png')
# height, width, channels = img.shape


@app.post("/infer")
async def infer(file: UploadFile = File(...)):
    img_bytes = await file.read()
    img = cv.imdecode(np.frombuffer(img_bytes, np.uint8), cv.IMREAD_COLOR)


    if img is None:
        return None

    height, width, channels = img.shape
    trans_img = Compose([
                transforms.ToTensor(),
                transforms.Resize((224, 224)),
                transforms.Normalize(
                    mean=[0.485, 0.456, 0.40],
                    std=[0.229, 0.224, 0.225]
                )
            ])

    img_tensor = trans_img(img)
    img_tensor = img_tensor.unsqueeze(0)

    model.eval()

    with torch.no_grad():
      rs = model(img_tensor)

    boxes = rs[0]['boxes']
    # print(boxes)


    img_crop = []
    for b in boxes:
      cv.rectangle(img, ( int(b[0] / 224 * width), int(b[1] / 224 * height) ), ( int(b[2] / 224 * width), int(b[3] / 224 * height) ), (255, 0, 0), 2)
      y1 = int(b[1] / 224 * height)
      y2 = int(b[3] / 224 * height)
      x1 = int(b[0] / 224 * width)
      x2 = int(b[2] / 224 * width)
      img_crop.append(img[y1:y2, x1:x2])



    model_facenet = InceptionResnetV1(pretrained="vggface2").eval()

    trans = transforms.Compose([
        transforms.ToPILImage(),
        transforms.Resize((160, 160)),
        transforms.ToTensor(),
        transforms.Normalize([0.5, 0.5, 0.5], [0.5, 0.5, 0.5]),
    ])

    img = trans(img_crop[0])
    img = img.unsqueeze(0)
    # print(img.shape)

    rs = model_facenet(img)
    return rs[0].tolist()

if __name__ == "__main__":
    uvicorn.run(
        "api:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )


