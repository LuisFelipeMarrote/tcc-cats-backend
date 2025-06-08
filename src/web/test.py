import sys
import torch
from PIL import Image
import torchvision.transforms as transforms
import torch.nn.functional as F
from SiameseNetwork import SiameseNetwork 

# Recebe um caminho para a imagem alvo e uma lista de caminhos para amostras.
def process_image(target, samples):
    try:
        model = SiameseNetwork(freeze_backbone=True)
        model.load_state_dict(torch.load("/home/luisf/vc/model/siamese_model_v3.pth", map_location=torch.device('cpu')))
        model.eval()

        transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
        ])

        results = []

        img_target = transform(Image.open(target).convert("RGB")).unsqueeze(0)

        for sample in samples:
            if sample.strip() == "":
                results.append("")
                continue

            img_sample = transform(Image.open(sample).convert("RGB")).unsqueeze(0)

            with torch.no_grad():
                embedding1, embedding2 = model(img_target, img_sample)

            euclidean = F.pairwise_distance(embedding1, embedding2).item()
            results.append(euclidean)
        return results

    except Exception as e:
        return f"Error processing images: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python compare.py <target_path> <sample1> <sample2> ...")
        sys.exit(1)

    target = sys.argv[1]
    samples = sys.argv[2:]  # Corrigido para pegar vários arquivos
    result = process_image(target, samples)
    print(result)
