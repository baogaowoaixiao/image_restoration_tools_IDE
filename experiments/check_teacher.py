"""Compare an 8-bit input/output PNG pair with the upstream TM-BSN teacher."""
from pathlib import Path
import hashlib
import sys

import numpy as np
from PIL import Image
import torch

if len(sys.argv) < 4 or len(sys.argv) % 2:
    raise SystemExit('Usage: check_teacher.py UPSTREAM INPUT.png OUTPUT.png [INPUT.png OUTPUT.png ...]')

sys.path.insert(0, str(Path(sys.argv[1]).resolve()))
from model.TMBSN import TMBSN

ckpt = Path(sys.argv[1]) / 'ckpt/TMBSN_SIDD.pth'
assert hashlib.sha256(ckpt.read_bytes()).hexdigest() == 'c222fc8b5cddc5623a9a9a7ac7cd31d1e379bc06323116ca75f8f1f69894af08'
model = TMBSN(in_channels=3, feat_channels=48, block_nums=5)
model.load_state_dict(torch.load(ckpt, weights_only=True, map_location='cpu'))
device = 'cuda' if torch.cuda.is_available() else 'cpu'
torch.backends.cudnn.allow_tf32 = False
model.eval().to(device)


@torch.inference_mode()
def predict(image):
    h, w = image.shape[:2]
    padded = np.pad(image, ((0, -h % 256), (0, -w % 256), (0, 0)), mode='reflect')
    out = np.empty_like(padded)
    for y in range(0, h, 256):
        for x in range(0, w, 256):
            tile = torch.from_numpy(padded[y:y+256, x:x+256]).permute(2, 0, 1)[None].to(device) / 255
            tile = torch.nn.functional.pad(tile, (16, 16, 16, 16), mode='reflect')
            result = model(tile, 2)[0, :, 16:-16, 16:-16].permute(1, 2, 0)
            out[y:y+256, x:x+256] = (result.clamp(0, 1) * 255).round().cpu().numpy()
    return out[:h, :w]


for inp, ref in zip(sys.argv[2::2], sys.argv[3::2]):
    expected = predict(np.array(Image.open(inp).convert('RGB')))
    actual = np.array(Image.open(ref).convert('RGB'))
    assert actual.shape == expected.shape
    diff = np.abs(actual.astype(np.int16) - expected)
    print(inp, device, 'max', diff.max(), 'MAE', diff.mean(), 'different', np.count_nonzero(diff), 'of', diff.size)
    assert diff.max() <= 1 and diff.mean() < 0.001
