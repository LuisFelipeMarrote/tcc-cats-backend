import sys
import io
import json
import torch
from PIL import Image
import torchvision.transforms as transforms
import torch.nn.functional as F
from SiameseNetwork import SiameseNetwork # Assuming SiameseNetwork is correctly defined

# Recebe um buffer de imagem alvo e uma lista de buffers para amostras.
def process_image(target_buffer, sample_buffers):
    try:
        model = SiameseNetwork(freeze_backbone=True)
        model.load_state_dict(torch.load("/home/luisf/vc/model/siamese_model_v3.pth", map_location=torch.device('cpu')))
        model.eval()

        transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
        ])

        results = []

        # Load target image from buffer
        img_target = transform(Image.open(io.BytesIO(target_buffer)).convert("RGB")).unsqueeze(0)

        for sample_buffer in sample_buffers:
            # Check for empty buffers (if any are sent as empty strings/bytes)
            if not sample_buffer: # Checks for empty bytes objects
                results.append("")
                continue

            # Load sample image from buffer
            img_sample = transform(Image.open(io.BytesIO(sample_buffer)).convert("RGB")).unsqueeze(0)

            with torch.no_grad():
                embedding1, embedding2 = model(img_target, img_sample)

            euclidean = F.pairwise_distance(embedding1, embedding2).item()
            # cosine = F.cosine_similarity(embedding1, embedding2).item() # Not used in results
            # dot = torch.sum(embedding1 * embedding2).item() # Not used in results

            results.append(euclidean)
        return results

    except Exception as e:
        # It's better to print errors to stderr and return a structured error message
        # or raise the exception for the caller to handle.
        # For simplicity, returning a string error here as per your original code's pattern.
        return f"Error processing images: {str(e)}"

if __name__ == "__main__":
    # The script will now expect data from stdin.
    # The first line (after any initial setup/meta-data) will be the target image.
    # Subsequent lines will be sample images.
    # We'll use a simple protocol:
    # 1. First line: Length of target image buffer (as int)
    # 2. Next `length` bytes: Target image buffer
    # 3. Next line: Number of samples (as int)
    # 4. For each sample:
    #    a. Next line: Length of sample image buffer (as int)
    #    b. Next `length` bytes: Sample image buffer

    try:
        # Read target image length
        target_len_str = sys.stdin.readline().strip()
        if not target_len_str:
            print(json.dumps({"error": "Missing target image length"}), file=sys.stderr)
            sys.exit(1)
        target_len = int(target_len_str)

        # Read target image buffer
        target_buffer = sys.stdin.buffer.read(target_len)

        # Read number of samples
        num_samples_str = sys.stdin.readline().strip()
        if not num_samples_str:
            print(json.dumps({"error": "Missing number of samples"}), file=sys.stderr)
            sys.exit(1)
        num_samples = int(num_samples_str)

        sample_buffers = []
        for _ in range(num_samples):
            # Read sample image length
            sample_len_str = sys.stdin.readline().strip()
            if not sample_len_str:
                print(json.dumps({"error": f"Missing sample image length for sample {_}"}), file=sys.stderr)
                sys.exit(1)
            sample_len = int(sample_len_str)

            # Read sample image buffer
            sample_buffer = sys.stdin.buffer.read(sample_len)
            sample_buffers.append(sample_buffer)

        result = process_image(target_buffer, sample_buffers)
        print(json.dumps(result, indent=2))

    except ValueError as ve:
        print(json.dumps({"error": f"Invalid input format: {str(ve)}"}), file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(json.dumps({"error": f"An unexpected error occurred: {str(e)}"}), file=sys.stderr)
        sys.exit(1)