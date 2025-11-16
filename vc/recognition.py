import struct
import sys
import io
import json
import torch
from PIL import Image
import torchvision.transforms as transforms
import torch.nn.functional as F
from SiameseNetwork import SiameseNetwork

def read_u32_be(stream):
    data = stream.read(4)
    if len(data) < 4:
        raise EOFError("Unexpected end of input when reading length header (expected 4 bytes)")
    return struct.unpack('>I', data)[0] # '>I' means Big-endian, unsigned int

# Recebe um buffer de imagem alvo e uma lista de buffers para amostras.
def process_image(target_buffer, sample_buffers):
    try:
        model = SiameseNetwork(freeze_backbone=True)
        model.load_state_dict(torch.load("./vc/model/siamese_model_v4.pth", map_location=torch.device('cpu')))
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
    print("DEBUG: recognition.py script started.", file=sys.stderr)
    try:
        # Read target image length
        target_len = read_u32_be(sys.stdin.buffer)

        target_buffer = sys.stdin.buffer.read(target_len)
        if len(target_buffer) < target_len:
            raise EOFError(f"Premature end of input for target image. Expected {target_len}, got {len(target_buffer)}")

        # Read number of samples
        num_samples = read_u32_be(sys.stdin.buffer)

        sample_buffers = []
        for i in range(num_samples):
            sample_len = read_u32_be(sys.stdin.buffer)

            sample_buffer = sys.stdin.buffer.read(sample_len)
            if len(sample_buffer) < sample_len:
                raise EOFError(f"Premature end of input for sample {i} data. Expected {sample_len}, got {len(sample_buffer)}")
            sample_buffers.append(sample_buffer)
            
        result = process_image(target_buffer, sample_buffers)
        
        print(json.dumps(result, indent=2))

    except EOFError as e:
        print(f"CRITICAL ERROR: Input stream ended unexpectedly: {e}", file=sys.stderr)
        sys.exit(1)
    except ValueError as e: # Catch specific errors like image parsing
        print(f"CRITICAL ERROR: Input data processing failed: {e}", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"CRITICAL ERROR: An unhandled exception occurred in main: {str(e)}", file=sys.stderr)
        sys.exit(1)
