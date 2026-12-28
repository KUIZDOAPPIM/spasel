"""Plat akhir (1440x2560 menegak, 1920x1080 melintang) dan peta kedalaman (Depth Anything V2). python 5_plat.py DA.onnx MASUK KELUAR"""
import sys, glob, os, numpy as np, cv2, onnxruntime as ort
D, I, O = sys.argv[1:]; os.makedirs(O, exist_ok=True); op = ort.SessionOptions(); op.intra_op_num_threads = 2; s = ort.InferenceSession(D, op); inp = s.get_inputs()[0]; h, w = inp.shape[2:]
for f in sorted(glob.glob(I+"/*.png")):
    k = os.path.basename(f)[:-4]; t = f"{O}/{k}.jpg"
    if os.path.exists(t) and os.path.getmtime(t) > os.path.getmtime(f): continue
    im = cv2.imread(f); Z = (1440, 2560) if im.shape[0] > im.shape[1] else (1920, 1080); b = cv2.resize(im, Z, interpolation=cv2.INTER_AREA if im.shape[1] > Z[0] else cv2.INTER_LANCZOS4).astype(np.float32); b += (.18 if im.shape[1] > Z[0] else .45)*(b-cv2.GaussianBlur(b, (0, 0), 1.8)); cv2.imwrite(t, np.clip(b, 0, 255).astype(np.uint8), [1, 95])
    x = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA)[:, :, ::-1].astype(np.float32)/255; d = s.run(None, {inp.name: x.transpose(2, 0, 1)[None]})[0].squeeze()
    d = np.clip((d-np.percentile(d, 1))/(np.percentile(d, 99)-np.percentile(d, 1)+1e-6), 0, 1).astype(np.float32); q = (Z[0]//4, Z[1]//4); d = cv2.GaussianBlur(cv2.dilate(cv2.resize(d, q), np.ones((9, 9))), (0, 0), 9); cv2.imwrite(f"{O}/{k}_d.png", (d*65535).astype(np.uint16)); print(k, end=" ", flush=True)
