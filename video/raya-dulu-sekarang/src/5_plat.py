"""Plat akhir 2560x1440 dan peta kedalaman (Depth Anything V2). python 5_plat.py DA.onnx MASUK KELUAR"""
import sys, glob, os, numpy as np, cv2, onnxruntime as ort
D, I, O = sys.argv[1:]; os.makedirs(O, exist_ok=True); op = ort.SessionOptions(); op.intra_op_num_threads = 2
s = ort.InferenceSession(D, op); inp = s.get_inputs()[0]; h, w = inp.shape[2:]
for f in sorted(glob.glob(I+"/*.png")+glob.glob(I+"/*.jpg")):
    k = os.path.basename(f)[:-4]; t = f"{O}/{k}.jpg"
    if os.path.exists(t) and os.path.getmtime(t) > os.path.getmtime(f): continue
    im = cv2.imread(f); b = cv2.resize(im, (2560, 1440), interpolation=cv2.INTER_AREA if im.shape[1] > 2560 else cv2.INTER_LANCZOS4).astype(np.float32); b += (.15 if im.shape[1] > 2560 else .45)*(b-cv2.GaussianBlur(b, (0, 0), 1.8)); cv2.imwrite(t, np.clip(b, 0, 255).astype(np.uint8), [1, 95])
    x = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA)[:, :, ::-1].astype(np.float32)/255; d = s.run(None, {inp.name: x.transpose(2, 0, 1)[None]})[0].squeeze()
    d = np.clip((d-np.percentile(d, 1))/(np.percentile(d, 99)-np.percentile(d, 1)+1e-6), 0, 1).astype(np.float32); d = cv2.GaussianBlur(cv2.dilate(cv2.resize(d, (1024, 576)), np.ones((9, 9))), (0, 0), 11); cv2.imwrite(f"{O}/{k}_d.png", (d*65535).astype(np.uint16)); print(k, end=" ", flush=True)
