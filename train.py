#TRAIN MODEL
import torch
from torch.utils.data import DataLoader
from dataset import Mydata
from mymodel import CustomFasterRCNN_Train
import torch.nn as nn
from tqdm import tqdm


def train():
    data_train = Mydata(root="infor/infor", opt="train")

    def getData(batch):
        all_imgs = []
        all_target = []
        for img,target in batch:
            all_imgs.append(img)
            all_target.append(target)
        return all_imgs, all_target

    data_train_loader = DataLoader(
        dataset=data_train,
        drop_last=True,
        shuffle=True,
        batch_size=32,
        num_workers=3,
        collate_fn=getData
    )

    model = CustomFasterRCNN_Train()
    model = model.cuda()
    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.SGD(model.parameters(), lr=0.01, momentum=0.9)
    epoch = 100
    model = model.train()
    for i in range(epoch):
        pr = tqdm(data_train_loader)
        for img, target in pr:
            img = [i.cuda() for i in img]
            target = [{k: v.cuda() for k, v in t.items()} for t in target]

            loss = model(img, target)
            loss_classifier = loss['loss_classifier']
            loss_box_reg = loss['loss_box_reg']
            loss_objectness = loss['loss_objectness']
            loss_rpn_box_reg = loss['loss_rpn_box_reg']
            sum_loss = loss_classifier + loss_box_reg + loss_objectness + loss_rpn_box_reg
            pr.set_description("with epoch {} => loss is {:4f}".format(i+1, sum_loss))

            optimizer.zero_grad()
            sum_loss.backward()
            optimizer.step()

    torch.save(model.state_dict(), "model.pth")

if __name__ == '__main__':
    train()


