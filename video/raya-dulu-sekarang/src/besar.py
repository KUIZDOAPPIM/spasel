"""Pembesaran 4x Real-ESRGAN (ONNX, jubin 128) dengan pertindihan."""
import numpy as np, cv2, onnxruntime as ort
class Besar:
    def __init__(s, f, th=2):
        o = ort.SessionOptions(); o.intra_op_num_threads = th; s.s = ort.InferenceSession(f, o); s.n = s.s.get_inputs()[0].name
    def __call__(s, im, tp=10):                                      # im BGR uint8 -> BGR float 0..255, 4x
        h, w = im.shape[:2]; q = 128-2*tp; x = cv2.copyMakeBorder(im, tp, tp+q, tp, tp+q, cv2.BORDER_REFLECT)[:, :, ::-1].astype(np.float32)/255; o = np.zeros(((h+q)*4, (w+q)*4, 3), np.float32)
        for y in range(0, h, q):
            for z in range(0, w, q): r = s.s.run(None, {s.n: x[y:y+128, z:z+128].transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0); o[y*4:(y+q)*4, z*4:(z+q)*4] = r[tp*4:-tp*4, tp*4:-tp*4]
        return np.clip(o[:h*4, :w*4, ::-1], 0, 1)*255
