"""Muat klip suara (mp3) sebagai numpy, dengan senyap di awal dan hujung dibuang."""
import os, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
VO = os.path.join(HERE, '..', 'suara')
SR = 44100
_cache = {}

def load(k):
    if k not in _cache:
        af = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
        raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', os.path.join(VO, f'vo_{k}.mp3'), '-af', af, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'],
                             capture_output=True, check=True).stdout
        _cache[k] = np.frombuffer(raw, np.float32).astype(np.float64)
    return _cache[k]

def dur(k): return len(load(k)) / SR
