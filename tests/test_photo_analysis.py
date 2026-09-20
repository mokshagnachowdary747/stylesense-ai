import os
import sys
import io
import json
from PIL import Image

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

from fastapi.testclient import TestClient
from backend.main import app

def test_photo_analysis():
    # Create test portrait
    img = Image.new('RGB', (200, 200), color=(220, 180, 140))
    for y in range(100, 200):
        for x in range(200):
            img.putpixel((x, y), (30, 45, 65))  # navy garment

    buf = io.BytesIO()
    img.save(buf, format='JPEG')
    img_bytes = buf.getvalue()

    client = TestClient(app)
    response = client.post(
        "/api/analyze-photo",
        files={"file": ("test_portrait.jpg", img_bytes, "image/jpeg")}
    )
    
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    print('Photo Analysis Status:', data['status'])
    print('Gender Presentation:', data['data']['gender_label'])
    print('Complexion Undertone:', data['data']['complexion_undertone'])
    print('Dominant Garment Color:', data['data']['visible_clothing']['dominant_color'])
    print('Recommended Palette Colors Count:', len(data['data']['color_palette']['recommended']))
    styling = data['data']['styling_recommendations']
    print('Flattering Silhouettes Count:', len(styling.get('flattering_silhouettes', [])))
    print('Silhouette Strategies Count:', len(styling.get('silhouette_strategies', [])))
    print('Alternative Palettes Count:', len(data['data'].get('alternative_palettes', [])))
    
    assert data['status'] == 'success'
    assert len(data['data']['color_palette']['recommended']) > 0
    assert len(styling.get('flattering_silhouettes', [])) >= 2
    assert len(styling.get('silhouette_strategies', [])) >= 4
    assert len(data['data'].get('alternative_palettes', [])) >= 2
    print('PHOTO ANALYSIS API PASSED!')

if __name__ == '__main__':
    test_photo_analysis()

