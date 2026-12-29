// Tetapan Remotion: WebGL melalui ANGLE; di mesin tanpa GPU gunakan --gl=swangle
import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');Config.setJpegQuality(95);Config.setCrf(18);Config.setChromiumOpenGlRenderer(process.env.GL||'angle');Config.setDelayRenderTimeoutInMilliseconds(180000);
Config.setEntryPoint("src/index.jsx");
if(process.env.CHROME)Config.setBrowserExecutable(process.env.CHROME);
