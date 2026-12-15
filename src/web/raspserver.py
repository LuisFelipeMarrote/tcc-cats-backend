# main.py
import cv2
import requests
import time
from ultralytics import YOLO


def cat_detector(video_path, server_url, model_path='yolov8n.pt'):
    model = YOLO(model_path)
    cap = cv2.VideoCapture(video_path)

    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break

        results = model(frame, imgsz=320, device='cpu', classes=[15])  # class 15 = cat
        boxes = results[0].boxes

        if boxes is not None and len(boxes) > 0:
            for box in boxes:
                x1, y1, x2, y2 = map(int, box.xyxy[0])
                cat_crop = frame[y1:y2, x1:x2]
                _, img_encoded = cv2.imencode('.jpg', cat_crop)
                response = requests.post(
                    server_url,
                    files={'image': ('image.jpg', img_encoded.tobytes(), 'image/jpeg')}
                )
                print(f"📤 Sent image, server responded with {response.status_code}")

        time.sleep(7)

    cap.release()

if __name__ == "__main__":
    cat_detector("video", "https:// 192.168.15.12:7770/image");
