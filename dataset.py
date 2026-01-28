import torch
import torch.nn as nn
import os
import cv2 as cv
from torchvision.transforms import transforms, Compose

class Mydata():
    def __init__(self, root, opt):
        path_folder = os.path.join(root, opt)

        path_to_imgs = os.path.join(path_folder, 'images')
        path_to_labels = os.path.join(path_folder, 'labels')

        name_of_imgs = os.listdir(path_to_imgs)
        name_of_imgs = [os.path.join(path_to_imgs,n) for n in name_of_imgs] # path anh

        name_of_labels = os.listdir(path_to_labels)
        name_of_labels = [os.path.join(path_to_labels, n) for n in name_of_labels] # path gom id va label

        self.path_imgs = []
        self.path_labels = []
        for noi in name_of_imgs:
            for nol in name_of_labels:
                noi_ = noi.split("\\")
                noi_ = noi_[len(noi_) - 1].replace(".jpg", "")

                nol_ = nol.split("\\")
                nol_ = nol_[len(nol_) - 1].replace('.txt', "")

                if noi_== nol_:
                    self.path_imgs.append(noi)
                    self.path_labels.append(nol)

    def __len__(self):
        return len(self.path_labels)

    def __getitem__(self, item):
        img = cv.imread(self.path_imgs[item])
        height_img, width_img, channels_img = img.shape
        trans_img = Compose([
            transforms.ToTensor(),
            transforms.Resize((224, 224))
        ])
        labels = []
        boxes = []
        target = {}
        with open(self.path_labels[item], 'r') as fo:
            data = fo.readlines()
            data = [f.replace("\n", "") for f in data]
            data = [f.split(" ") for f in data]
            for l in data:
                id = float(l[0])
                xcent = float(l[1])
                ycent = float(l[2])
                width = float(l[3])
                height = float(l[4])
                xmin = ((xcent-width/2)*width_img)/width_img*224
                ymin = ((ycent-height/2)*height_img)/height_img*224
                xmax = ((xcent+width/2)*width_img)/width_img*224
                ymax = ((ycent+height/2)*height_img)/height_img*224
                if id == 0: labels.append(1)
                boxes.append([xmin, ymin, xmax, ymax])
        img_new = trans_img(img)
        labels = torch.LongTensor(labels)
        boxes = torch.FloatTensor(boxes)
        target['boxes'] = boxes
        target['labels'] = labels
        return img_new, target

if __name__ == '__main__':
    rs = Mydata(root="infor", opt="train")
    img, target = rs.__getitem__(17)
    print(img)
    print(target)

    # check xem toa do co dung la x_center, y_center, w, h
    # img = cv.imread(path_img)
    # height_img, width_img, channels_img = img.shape

    # with open(path_label, 'r') as fo:
    #     label = fo.readlines()
    #     label = [f.replace("\n", "") for f in label]
    #     label = [f.split(" ") for f in label]
    #     for l in label:
    #         id = float(l[0])
    #         xcent = float(l[1])
    #         ycent = float(l[2])
    #         width = float(l[3])
    #         height = float(l[4])
    #         xmin = (xcent-width/2)*width_img
    #         ymin = (ycent-height/2)*height_img
    #         xmax = (xcent+width/2)*width_img
    #         ymax = (ycent+height/2)*height_img
    #         cv.rectangle(img, (int(xmin), int(ymin)), (int(xmax), int(ymax)), color=(0, 255, 0), thickness=3)
    #     cv.imwrite("test.jpg", img)
