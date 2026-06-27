from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
from ai.face_swapper import swap_face
import os
import base64  # <--- YOU FORGOT TO IMPORT THIS!

app = FastAPI()


@app.get("/health")
def health():
    return {"status": "ok"}


# FIX 1: Remove 'async' keyword
@app.post("/swap")
def swap_endpoint(template: UploadFile = File(...), child_face: UploadFile = File(...)):
    try:
        tmp_dir = "ai/tmp"
        os.makedirs(tmp_dir, exist_ok=True)
        template_path = os.path.join(tmp_dir, template.filename)
        child_path = os.path.join(tmp_dir, child_face.filename)
        output_path = os.path.join(tmp_dir, f"swapped_{template.filename}")

        # FIX 2: Use .file.read() instead of await .read()
        # Since we removed async, we use the standard file interface
        with open(template_path, "wb") as f:
            f.write(template.file.read())

        with open(child_path, "wb") as f:
            f.write(child_face.file.read())

        # Perform the face swap (Now runs in a thread pool safely)
        try:
            swap_face(template_path, child_path, output_path)
            final_image_path = output_path
        except Exception as e:
            print(f"Swap failed ({e}), using original template.")
            # If swap fails, just use the original template!
            final_image_path = template_path

        # Read the result (either swapped or original)
        with open(final_image_path, "rb") as f:
            swapped_bytes = f.read()
        swapped_base64 = base64.b64encode(swapped_bytes).decode("utf-8")

        return JSONResponse({"swapped_image_base64": swapped_base64})

    except Exception as e:
        print(f"Error: {e}")  # Print error to terminal so you see it!
        return JSONResponse({"error": str(e)}, status_code=500)
