"""Kemasan kecil pada plat halus: buang corak seperti wang kertas pada kipas sampul (j1) dan titik putih pada hidung (z4). python 3d_kemas.py HALUS"""
import sys, cv2, numpy as np
H = sys.argv[1]; pt = lambda im, P: (np.float32(P)*np.float32([im.shape[1], im.shape[0]])).astype(np.int32)
im = cv2.imread(f"{H}/j1.png"); t = lambda x, y: (.13+x/800*.5, .11+y/450*.5)
for P in ([t(427, 260), t(456, 262), t(432, 372), t(402, 390)], [t(480, 268), t(518, 274), t(462, 372), t(438, 372)], [t(438, 262), t(486, 268), t(454, 352), t(424, 384)]):
    m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [pt(im, P)], 255); x, y, w, h = cv2.boundingRect(m); a = im[y:y+h, x:x+w].astype(np.float32); q = (cv2.erode(m, np.ones((9, 9)))[y:y+h, x:x+w] > 0); L = a.mean(2); hi = q & (L > np.percentile(L[q], 45)); c = np.median(a[hi], 0)
    v, u = np.mgrid[0:h, 0:w]; K = np.column_stack([u[hi], v[hi], np.ones(hi.sum())]); k = np.linalg.lstsq(K, L[hi], rcond=None)[0]; s = (k[0]*u+k[1]*v+k[2])/c.mean(); g = c*np.clip(s, .7, 1.25)[..., None]+np.random.default_rng(1).standard_normal((h, w, 1))*1.5
    al = cv2.GaussianBlur(m[y:y+h, x:x+w].astype(np.float32)/255, (0, 0), 4)[..., None]; im[y:y+h, x:x+w] = np.clip(a*(1-al)+g*al, 0, 255)
cv2.imwrite(f"{H}/j1.png", im)
im = cv2.imread(f"{H}/z4.png"); x0, y0 = .25, .02; cx, cy = int((x0+305/800*.6)*im.shape[1]), int((y0+265/450*.6)*im.shape[0]); r = 26; a = im[cy-r:cy+r, cx-r:cx+r]; b = cv2.medianBlur(a, 21); m = cv2.dilate(((a.astype(int).min(2)-b.astype(int).min(2)) > 16).astype(np.uint8), np.ones((7, 7))); im[cy-r:cy+r, cx-r:cx+r] = np.where(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.5)[..., None] > .35, b, a); cv2.imwrite(f"{H}/z4.png", im)
