// Paradox Motion & B-Roll Studio Engine

const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d');
const viewport = document.getElementById('viewport-container');

// State
let currentScene = 'neural';
let currentTheme = 'neon';
let speedMultiplier = 1.0;
let densityFactor = 100;
let isPaused = false;
let animationFrameId = null;

// Color Palettes
const THEMES = {
  neon: { primary: '#00f2ff', glow: 'rgba(0, 242, 255, 0.4)', bg: '#060913', secondary: '#38bdf8' },
  purple: { primary: '#c084fc', glow: 'rgba(192, 132, 252, 0.4)', bg: '#0d0716', secondary: '#e879f9' },
  emerald: { primary: '#10b981', glow: 'rgba(16, 185, 129, 0.4)', bg: '#03140e', secondary: '#34d399' },
  crimson: { primary: '#f43f5e', glow: 'rgba(244, 63, 94, 0.4)', bg: '#160408', secondary: '#fb7185' },
  gold: { primary: '#f59e0b', glow: 'rgba(245, 158, 11, 0.4)', bg: '#140c03', secondary: '#fbbf24' }
};

// Canvas Resolution Setup
function resizeCanvas() {
  const rect = viewport.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  initCurrentScene();
}

window.addEventListener('resize', resizeCanvas);

// ==========================================
// SCENE 1: NEURAL WEB ENGINE
// ==========================================
class NeuralNetwork {
  constructor() {
    this.nodes = [];
  }

  init(width, height) {
    this.nodes = [];
    const count = Math.floor((densityFactor / 100) * 80);
    for (let i = 0; i < count; i++) {
      this.nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 2.5 + 1.5,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  update(width, height) {
    const theme = THEMES[currentTheme];
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, width, height);

    const maxDist = 130;
    for (let i = 0; i < this.nodes.length; i++) {
      const a = this.nodes[i];
      a.x += a.vx * speedMultiplier;
      a.y += a.vy * speedMultiplier;
      a.pulse += 0.05 * speedMultiplier;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      // Draw Connections
      for (let j = i + 1; j < this.nodes.length; j++) {
        const b = this.nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.45;
          ctx.strokeStyle = theme.primary;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw Node
      ctx.globalAlpha = 0.8 + Math.sin(a.pulse) * 0.2;
      ctx.fillStyle = theme.primary;
      ctx.shadowColor = theme.primary;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1.0;
  }
}

// ==========================================
// SCENE 2: 3D CYBER GRID ENGINE
// ==========================================
class CyberGrid {
  constructor() {
    this.offset = 0;
  }

  init() {
    this.offset = 0;
  }

  update(width, height) {
    const theme = THEMES[currentTheme];
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, width, height);

    this.offset = (this.offset + 2 * speedMultiplier) % 40;

    const horizonY = height * 0.45;
    const vanishX = width / 2;

    // Horizon Glow
    const gradient = ctx.createLinearGradient(0, horizonY - 100, 0, horizonY + 50);
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    gradient.addColorStop(0.5, theme.glow);
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, horizonY - 100, width, 150);

    // Glowing Horizon Line
    ctx.strokeStyle = theme.primary;
    ctx.lineWidth = 2;
    ctx.shadowColor = theme.primary;
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(width, horizonY);
    ctx.stroke();

    // Perspective Lines
    const numLines = 26;
    for (let i = -numLines; i <= numLines; i++) {
      const bottomX = vanishX + i * (width / 14);
      ctx.beginPath();
      ctx.moveTo(vanishX, horizonY);
      ctx.lineTo(bottomX, height);
      ctx.stroke();
    }

    // Horizontal Lines moving down
    for (let y = 0; y < height - horizonY; y += 40) {
      const currentY = horizonY + Math.pow((y + this.offset) / (height - horizonY), 2.2) * (height - horizonY);
      if (currentY <= height) {
        ctx.beginPath();
        ctx.moveTo(0, currentY);
        ctx.lineTo(width, currentY);
        ctx.stroke();
      }
    }
    ctx.shadowBlur = 0;
  }
}

// ==========================================
// SCENE 3: MATRIX DIGITAL RAIN
// ==========================================
class MatrixRain {
  constructor() {
    this.drops = [];
    this.fontSize = 18;
    this.chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]=/*+~#@$%&';
  }

  init(width) {
    const cols = Math.floor(width / this.fontSize);
    this.drops = [];
    for (let i = 0; i < cols; i++) {
      this.drops.push(Math.random() * -100);
    }
  }

  update(width, height) {
    const theme = THEMES[currentTheme];
    ctx.fillStyle = 'rgba(6, 9, 19, 0.15)';
    ctx.fillRect(0, 0, width, height);

    ctx.font = `bold ${this.fontSize}px 'Fira Code', monospace`;

    for (let i = 0; i < this.drops.length; i++) {
      const char = this.chars[Math.floor(Math.random() * this.chars.length)];
      const x = i * this.fontSize;
      const y = this.drops[i] * this.fontSize;

      // Glow lead character
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = theme.primary;
      ctx.shadowBlur = 8;
      ctx.fillText(char, x, y);

      // Trailing characters
      ctx.fillStyle = theme.primary;
      ctx.shadowBlur = 0;
      ctx.fillText(char, x, y - this.fontSize);

      if (y > height && Math.random() > 0.975) {
        this.drops[i] = 0;
      }
      this.drops[i] += 0.8 * speedMultiplier;
    }
  }
}

// ==========================================
// SCENE 4: PARTICLE WARP
// ==========================================
class ParticleWarp {
  constructor() {
    this.stars = [];
  }

  init(width, height) {
    this.stars = [];
    const count = Math.floor((densityFactor / 100) * 200);
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * width,
        prevZ: 0
      });
    }
  }

  update(width, height) {
    const theme = THEMES[currentTheme];
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    for (let star of this.stars) {
      star.prevZ = star.z;
      star.z -= 8 * speedMultiplier;

      if (star.z <= 0) {
        star.z = width;
        star.prevZ = width;
        star.x = (Math.random() - 0.5) * width * 2;
        star.y = (Math.random() - 0.5) * height * 2;
      }

      const k = 250 / star.z;
      const px = star.x * k + cx;
      const py = star.y * k + cy;

      const prevK = 250 / star.prevZ;
      const ppx = star.x * prevK + cx;
      const ppy = star.y * prevK + cy;

      const size = Math.max(0.5, (1 - star.z / width) * 3);
      const alpha = Math.min(1, (1 - star.z / width) * 1.5);

      ctx.strokeStyle = theme.primary;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(ppx, ppy);
      ctx.lineTo(px, py);
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;
  }
}

// ==========================================
// SCENE 5 & 6: OVERLAYS (CODE & KINETIC)
// ==========================================
const codeLines = [
  'import torch',
  'import torch.nn as nn',
  'from paradox_engine import TransformerCore',
  '',
  'class NeuralAttention(nn.Module):',
  '    def __init__(self, d_model=1024, heads=16):',
  '        super().__init__()',
  '        self.qkv_proj = nn.Linear(d_model, d_model * 3)',
  '        self.out_proj = nn.Linear(d_model, d_model)',
  '        self.scale = (d_model // heads) ** -0.5',
  '',
  '    def forward(self, x, mask=None):',
  '        B, N, C = x.shape',
  '        qkv = self.qkv_proj(x).reshape(B, N, 3, 16, C // 16)',
  '        attn = (q @ k.transpose(-2, -1)) * self.scale',
  '        return self.out_proj(attn.softmax(dim=-1) @ v)',
  '',
  '# Initializing Model Weights...',
  'model = NeuralAttention().to("cuda")',
  'print("🚀 Core Engine Active: 60 FPS Accelerated")'
];

let codeCharIndex = 0;
let codeString = codeLines.join('\n');
let terminalInterval = null;

function startCodeTyping() {
  const codeEl = document.getElementById('code-stream');
  codeEl.textContent = '';
  codeCharIndex = 0;
  clearInterval(terminalInterval);

  terminalInterval = setInterval(() => {
    if (codeCharIndex < codeString.length) {
      codeEl.textContent += codeString[codeCharIndex];
      codeCharIndex++;
      codeEl.parentElement.scrollTop = codeEl.parentElement.scrollHeight;
    } else {
      setTimeout(() => {
        codeEl.textContent = '';
        codeCharIndex = 0;
      }, 2500);
    }
  }, Math.max(15, 45 / speedMultiplier));
}

// Instantiate Engines
const neuralEngine = new NeuralNetwork();
const gridEngine = new CyberGrid();
const matrixEngine = new MatrixRain();
const warpEngine = new ParticleWarp();

function initCurrentScene() {
  const rect = viewport.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;

  document.getElementById('kinetic-overlay').classList.add('hidden');
  document.getElementById('terminal-overlay').classList.add('hidden');
  clearInterval(terminalInterval);

  if (currentScene === 'neural') {
    neuralEngine.init(w, h);
  } else if (currentScene === 'grid3d') {
    gridEngine.init();
  } else if (currentScene === 'matrix') {
    matrixEngine.init(w);
  } else if (currentScene === 'particles') {
    warpEngine.init(w, h);
  } else if (currentScene === 'terminal') {
    neuralEngine.init(w, h);
    document.getElementById('terminal-overlay').classList.remove('hidden');
    startCodeTyping();
  } else if (currentScene === 'kinetic') {
    gridEngine.init();
    document.getElementById('kinetic-overlay').classList.remove('hidden');
  }
}

// Main Animation Loop
function animate() {
  if (!isPaused) {
    const rect = viewport.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    if (currentScene === 'neural' || currentScene === 'terminal') {
      neuralEngine.update(w, h);
    } else if (currentScene === 'grid3d' || currentScene === 'kinetic') {
      gridEngine.update(w, h);
    } else if (currentScene === 'matrix') {
      matrixEngine.update(w, h);
    } else if (currentScene === 'particles') {
      warpEngine.update(w, h);
    }
  }
  animationFrameId = requestAnimationFrame(animate);
}

// UI Event Listeners
document.querySelectorAll('.scene-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.scene-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentScene = btn.dataset.scene;

    const kineticInputs = document.getElementById('kinetic-inputs');
    if (currentScene === 'kinetic') {
      kineticInputs.classList.remove('hidden');
    } else {
      kineticInputs.classList.add('hidden');
    }

    initCurrentScene();
  });
});

document.querySelectorAll('.theme-dot').forEach(dot => {
  dot.addEventListener('click', () => {
    document.querySelectorAll('.theme-dot').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
    currentTheme = dot.dataset.theme;
    document.body.className = `theme-${currentTheme}`;
  });
});

document.querySelectorAll('.ratio-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ratio-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const ratio = btn.dataset.ratio;
    viewport.className = `ratio-${ratio}`;
    setTimeout(resizeCanvas, 50);
  });
});

const speedSlider = document.getElementById('slider-speed');
const speedVal = document.getElementById('val-speed');
speedSlider.addEventListener('input', (e) => {
  speedMultiplier = parseFloat(e.target.value);
  speedVal.textContent = `${speedMultiplier.toFixed(1)}x`;
  if (currentScene === 'terminal') startCodeTyping();
});

const densitySlider = document.getElementById('slider-density');
const densityVal = document.getElementById('val-density');
densitySlider.addEventListener('input', (e) => {
  densityFactor = parseInt(e.target.value);
  densityVal.textContent = densityFactor;
  initCurrentScene();
});

// Custom Text for Kinetic
const inputTitle = document.getElementById('input-title');
const inputSub = document.getElementById('input-sub');
inputTitle.addEventListener('input', (e) => {
  document.getElementById('kinetic-title').textContent = e.target.value;
});
inputSub.addEventListener('input', (e) => {
  document.getElementById('kinetic-subtitle').textContent = e.target.value;
});

// Toggle Panel
const panel = document.getElementById('control-panel');
const btnToggle = document.getElementById('btn-toggle-panel');
const btnUnhide = document.getElementById('btn-unhide-panel');

function togglePanel(show) {
  if (show === undefined) {
    panel.classList.toggle('panel-hidden');
  } else if (show) {
    panel.classList.remove('panel-hidden');
  } else {
    panel.classList.add('panel-hidden');
  }
  btnUnhide.classList.toggle('hidden', !panel.classList.contains('panel-hidden'));
}

btnToggle.addEventListener('click', () => togglePanel(false));
btnUnhide.addEventListener('click', () => togglePanel(true));

// Fullscreen
const btnFullscreen = document.getElementById('btn-fullscreen');
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => alert(err.message));
  } else {
    document.exitFullscreen();
  }
}
btnFullscreen.addEventListener('click', toggleFullscreen);

// Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'h' || e.key === 'H') {
    togglePanel();
  } else if (e.key === 'f' || e.key === 'F') {
    toggleFullscreen();
  } else if (e.key === ' ') {
    e.preventDefault();
    isPaused = !isPaused;
  }
});

// Built-in Screen / Canvas Recording
let mediaRecorder = null;
let recordedChunks = [];
let recordStartTime = 0;
let recordTimerInterval = null;
const btnRecord = document.getElementById('btn-record');
const recIndicator = document.getElementById('rec-indicator');
const recTimer = document.getElementById('rec-timer');

btnRecord.addEventListener('click', () => {
  if (!mediaRecorder || mediaRecorder.state === 'inactive') {
    startRecording();
  } else {
    stopRecording();
  }
});

function startRecording() {
  recordedChunks = [];
  const stream = canvas.captureStream(60);

  let options = { mimeType: 'video/webm; codecs=vp9' };
  if (!MediaRecorder.isTypeSupported(options.mimeType)) {
    options = { mimeType: 'video/webm' };
  }

  try {
    mediaRecorder = new MediaRecorder(stream, options);
  } catch (e) {
    alert('Browser recording error: ' + e.message);
    return;
  }

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `b_roll_${currentScene}_${Date.now()}.webm`;
    a.click();
    URL.revokeObjectURL(url);
  };

  mediaRecorder.start();
  btnRecord.textContent = '⏹️ Stop & Save Clip';
  btnRecord.classList.add('recording');
  recIndicator.classList.remove('hidden');

  recordStartTime = Date.now();
  recordTimerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - recordStartTime) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    recTimer.textContent = `REC ${m}:${s}`;
  }, 1000);
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
    clearInterval(recordTimerInterval);
    btnRecord.textContent = '🔴 Start Recording';
    btnRecord.classList.remove('recording');
    recIndicator.classList.add('hidden');
    recTimer.textContent = 'REC 00:00';
  }
}

// Initial Boot
resizeCanvas();
animate();
