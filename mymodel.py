import torch
import torch.nn as nn
from torchvision.models.detection import fasterrcnn_mobilenet_v3_large_fpn, FasterRCNN_MobileNet_V3_Large_FPN_Weights

class CustomFasterRCNN_Train(nn.Module):
    def __init__(self):
        super().__init__()
        self.fas = fasterrcnn_mobilenet_v3_large_fpn(weights = FasterRCNN_MobileNet_V3_Large_FPN_Weights.DEFAULT)
        self.fas.roi_heads.box_predictor.cls_score = nn.Linear(in_features=1024, out_features=2, bias=True)
        self.fas.roi_heads.box_predictor.bbox_pred = nn.Linear(in_features=1024, out_features=8, bias=True)

    def forward(self, x, label):
        rs = self.fas(x, label)
        return rs

class CustomFasterRCNN_TestValid(nn.Module):
    def __init__(self):
        super().__init__()
        self.fas = fasterrcnn_mobilenet_v3_large_fpn(weights = FasterRCNN_MobileNet_V3_Large_FPN_Weights.DEFAULT)
        self.fas.roi_heads.box_predictor.cls_score = nn.Linear(in_features=1024, out_features=2, bias=True)
        self.fas.roi_heads.box_predictor.bbox_pred = nn.Linear(in_features=1024, out_features=8, bias=True)

    def forward(self, x):
        rs = self.fas(x)
        return rs


if __name__ == '__main__':
    model = CustomFasterRCNN_Train()

    # fake data
    data = torch.rand(1, 3, 224, 224)
    l = {'boxes': torch.tensor([[167.5625,  59.6750, 176.8375,  81.0250],
        [116.9875,  57.8375, 130.4625,  79.3625],
        [ 73.1500,  18.2875,  86.4500,  46.4625]]), 'labels': torch.tensor([1, 1, 1])}
    target = [l]
    rs = model(data, target)
    print(rs)