import cv2
import numpy as np
from PIL import Image
from insightface.app import FaceAnalysis
import insightface

# Load models ONCE
app = FaceAnalysis(name="buffalo_l")
app.prepare(ctx_id=0, det_size=(640, 640))

swapper = insightface.model_zoo.get_model(
    "ai/models/inswapper_128.onnx", download=False
)


def swap_face(template_path: str, child_path: str, output_path: str):
    template_img = cv2.imread(template_path)
    child_img = cv2.imread(child_path)

    if template_img is None or child_img is None:
        raise ValueError("Image not found")

    template_faces = app.get(template_img)
    child_faces = app.get(child_img)

    if not template_faces or not child_faces:
        raise ValueError("Face not detected")

    swapped = swapper.get(
        template_img, template_faces[0], child_faces[0], paste_back=True
    )

    swapped_rgb = cv2.cvtColor(swapped, cv2.COLOR_BGR2RGB)
    Image.fromarray(swapped_rgb).save(output_path)
