"""Naik taraf ke 4K (Real-ESRGAN padat x3, dicampur dengan Lanczos + penajaman) + peta kedalaman (Depth Anything V2). python 5_plat.py ESR DA.onnx MASUK KELUAR"""
import sys, glob, os, numpy as np, cv2, ncnn, onnxruntime as ort
E, D, I, O = sys.argv[1:]; os.makedirs(O, exist_ok=True)
net = ncnn.Net(); net.opt.num_threads = 4; net.load_param(E+".param"); net.load_model(E+".bin")
s = ort.InferenceSession(D); inp = s.get_inputs()[0]; H, W = inp.shape[2:]
def esr(im, t=256, p=12):
    h, w = im.shape[:2]; q = cv2.copyMakeBorder(im, p, p+t, p, p+t, cv2.BORDER_REFLECT); K = 3; out = np.zeros((h*K+t*K, w*K+t*K, 3), np.float32)
    for y in range(0, h, t):
        for x in range(0, w, t):
            b = q[y:y+t+2*p, x:x+t+2*p][:, :, ::-1].transpose(2, 0, 1).astype(np.float32)/255
            e = net.create_extractor(); m_ = ncnn.Mat(np.ascontiguousarray(b)).clone(); e.input("data", m_); r = np.array(e.extract("output")[1]).transpose(1, 2, 0)[:, :, ::-1]
            out[y*K:(y+t)*K, x*K:(x+t)*K] = r[p*K:(p+t)*K, p*K:(p+t)*K]
    return np.clip(out[:h*K, :w*K]*255, 0, 255).astype(np.uint8)
for f in sorted(glob.glob(I+"/*.png")):
    k = os.path.basename(f)[:-4]
    if os.path.exists(f"{O}/{k}.jpg") and os.path.getmtime(f"{O}/{k}.jpg") > os.path.getmtime(f): continue
    im = cv2.imread(f); big = esr(im); Z = (4096, 2304)
    lin = cv2.resize(im, Z, interpolation=cv2.INTER_LANCZOS4).astype(np.float32); lin += .55*(lin-cv2.GaussianBlur(lin, (0, 0), 2.2))     # tekstur asli kekal
    big = cv2.resize(big, Z, interpolation=cv2.INTER_AREA).astype(np.float32); big = np.clip(.5*big+.5*lin, 0, 255).astype(np.uint8)
    x = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)[:, :, ::-1].astype(np.float32)/255
    d = s.run(None, {inp.name: x.transpose(2, 0, 1)[None]})[0].squeeze(); d = (d-np.percentile(d, 1))/(np.percentile(d, 99)-np.percentile(d, 1)+1e-6)
    d = cv2.GaussianBlur(cv2.dilate(cv2.resize(np.clip(d, 0, 1).astype(np.float32), (1024, 576)), np.ones((9, 9))), (0, 0), 11)
    cv2.imwrite(f"{O}/{k}.jpg", big, [1, 96]); cv2.imwrite(f"{O}/{k}_d.png", (d*65535).astype(np.uint16)); print(k, flush=True)
