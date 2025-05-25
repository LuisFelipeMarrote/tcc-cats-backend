import sys
import torch
from PIL import Image
import torchvision.transforms as transforms
import torch.nn.functional as F
# Load your model architecture
from SiameseNetwork import SiameseNetwork  # or define it here if not in separate file

def process_image(path):
    try:
        model = SiameseNetwork()
        model.load_state_dict(torch.load("model/siamese_model1.pth", map_location=torch.device('cpu')))
        model.eval()

        # Image transform (same as training)
        transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
        ])

        # Load and preprocess images
        img1 = transform(Image.open("teste/test_image_1.jpeg").convert("RGB")).unsqueeze(0)
        img2 = transform(Image.open(path).convert("RGB")).unsqueeze(0)

        # Get embeddings
        with torch.no_grad():
            embedding1, embedding2 = model(img1, img2)

        euclidean = F.pairwise_distance(embedding1, embedding2).item()
        cosine = F.cosine_similarity(embedding1, embedding2).item()
        dot = torch.sum(embedding1 * embedding2).item()

        return f"{euclidean:.4f}"
    except Exception as e:
        return f"Error processing image: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("No image path provided.")
        sys.exit(1)
    
    image_path = sys.argv[1]
    result = process_image(image_path)
    print(result)