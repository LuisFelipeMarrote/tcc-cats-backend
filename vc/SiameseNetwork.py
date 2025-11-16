import torch
import torch.nn as nn
import torchvision.models as models

class SiameseNetwork(nn.Module):
    def __init__(self, freeze_backbone=True):
        super(SiameseNetwork, self).__init__()
        backbone = models.resnet18(weights=True)
        self.feature_extractor = nn.Sequential(*list(backbone.children())[:-1])

        if freeze_backbone:
            for param in self.feature_extractor.parameters():
                param.requires_grad = False

        self.embedding = nn.Sequential(
            nn.Flatten(),
            nn.Linear(512, 256),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(256, 128)
        )

    def forward_once(self, x):
        x = self.feature_extractor(x)
        x = self.embedding(x)
        return x

    def forward(self, x1, x2):
        out1 = self.forward_once(x1)
        out2 = self.forward_once(x2)
        return out1, out2

