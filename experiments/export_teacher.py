"""Build the weight-free browser graphs from a local checkout of parkjun210/TM-BSN."""
import base64
import hashlib
import json
from pathlib import Path
import sys
import io

import torch
import onnx

sys.path.insert(0, str(Path(sys.argv[1]).resolve()))
from model.TMBSN import TMBSN

checkpoint = Path(sys.argv[1]) / 'ckpt/TMBSN_SIDD.pth'
raw = checkpoint.read_bytes()
digest = hashlib.sha256(raw).hexdigest()
assert digest == 'c222fc8b5cddc5623a9a9a7ac7cd31d1e379bc06323116ca75f8f1f69894af08'
model = TMBSN(in_channels=3, feat_channels=48, block_nums=5)
model.load_state_dict(torch.load(checkpoint, weights_only=True, map_location='cpu'))
model.eval()
torch.set_num_threads(4)


def export(module, shape):
    buf = io.BytesIO()
    torch.onnx.export(module.eval(), torch.zeros(*shape), buf, opset_version=17,
                      input_names=['image'], output_names=['result'],
                      do_constant_folding=False, dynamo=False)
    data = buf.getvalue()
    graph = onnx.load_model_from_string(data)
    onnx.checker.check_model(graph)
    # Locate every initializer in the pinned checkpoint. Copy only graph structure.
    parts, spans, pos = [], [], 0
    for tensor in graph.graph.initializer:
        blob = tensor.raw_data
        at = data.index(blob, pos)
        spans.append([at, raw.index(blob), len(blob)])
        parts.append(data[pos:at])
        pos = at + len(blob)
    parts.append(data[pos:])
    return dict(spans=spans, graph=base64.b64encode(b''.join(parts)).decode(),
                bytes=len(data), graphSHA=hashlib.sha256(data).hexdigest())


# Rotation and the two shifts are handled in the worker. The pointwise head
# has no spatial dependencies, so it can operate on 16 rows at a time.
head = torch.nn.Sequential(model.nin_A, model.relu, model.nin_B, model.relu, model.nin_C)
spec = dict(sourceSHA=digest, trunk=export(model.unet, (1, 3, 288, 288)),
            head=export(head, (1, 384, 16, 256)))
target = Path(__file__).resolve().parents[1] / 'teacher.json.js'
payload = base64.b64encode(json.dumps(spec, separators=(',', ':')).encode()).decode()
target.write_bytes(("globalThis.phaseAssets['teacher.json']='" + payload + "';\n").encode())
print('Teacher parameters:', sum(p.numel() for p in model.parameters()), 'metadata:', target.stat().st_size)
