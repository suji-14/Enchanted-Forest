const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const startScreen = document.querySelector("#start-screen");
const journeyScreen = document.querySelector("#journey-screen");

function drawForest() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const pixelRatio = window.devicePixelRatio || 1;

  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#172d31");
  sky.addColorStop(0.52, "#31554c");
  sky.addColorStop(1, "#142b24");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const moonGlow = context.createRadialGradient(
    width * 0.73,
    height * 0.3,
    2,
    width * 0.73,
    height * 0.3,
    Math.min(width, height) * 0.4,
  );
  moonGlow.addColorStop(0, "rgb(211 210 157 / 24%)");
  moonGlow.addColorStop(1, "rgb(211 210 157 / 0%)");
  context.fillStyle = moonGlow;
  context.fillRect(0, 0, width, height);

  context.beginPath();
  context.arc(width * 0.73, height * 0.3, Math.min(width, height) * 0.065, 0, Math.PI * 2);
  context.fillStyle = "#e8e4bf";
  context.shadowColor = "rgb(230 229 183 / 70%)";
  context.shadowBlur = 35;
  context.fill();
  context.shadowBlur = 0;

  const mist = context.createLinearGradient(0, height * 0.48, 0, height * 0.86);
  mist.addColorStop(0, "rgb(183 202 165 / 0%)");
  mist.addColorStop(0.6, "rgb(183 202 165 / 15%)");
  mist.addColorStop(1, "rgb(183 202 165 / 0%)");
  context.fillStyle = mist;
  context.fillRect(0, height * 0.45, width, height * 0.42);

  function drawTrees(color, baseline, treeWidth, spacing, offset) {
    context.fillStyle = color;
    for (let x = -treeWidth + offset; x < width + treeWidth; x += spacing) {
      const top = height * (0.25 + 0.13 * (0.5 + 0.5 * Math.sin(x * 0.035)));
      context.beginPath();
      context.moveTo(x, baseline);
      context.lineTo(x + treeWidth * 0.5, top);
      context.lineTo(x + treeWidth, baseline);
      context.closePath();
      context.fill();
      context.fillRect(x + treeWidth * 0.43, top, treeWidth * 0.14, height - top);
    }
  }

  drawTrees("#234239", height * 0.77, Math.max(100, width * 0.14), Math.max(70, width * 0.1), 0);
  drawTrees("#142c25", height * 0.92, Math.max(120, width * 0.2), Math.max(85, width * 0.15), 35);

  const path = context.createLinearGradient(width * 0.5, height * 0.53, width * 0.5, height);
  path.addColorStop(0, "rgb(183 176 119 / 10%)");
  path.addColorStop(1, "rgb(183 176 119 / 0%)");
  context.beginPath();
  context.moveTo(width * 0.43, height);
  context.lineTo(width * 0.57, height);
  context.lineTo(width * 0.53, height * 0.55);
  context.lineTo(width * 0.49, height * 0.55);
  context.closePath();
  context.fillStyle = path;
  context.fill();

  for (let i = 0; i < 28; i += 1) {
    const x = ((i * 137.5) % 1000) / 1000 * width;
    const y = ((i * 83.7) % 700) / 1000 * height + height * 0.2;
    const radius = 1 + (i % 3) * 0.55;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = i % 2 ? "rgb(225 222 150 / 75%)" : "rgb(172 217 169 / 80%)";
    context.shadowColor = context.fillStyle;
    context.shadowBlur = 10;
    context.fill();
  }
  context.shadowBlur = 0;
}

document.querySelector("#play-button").addEventListener("click", () => {
  startScreen.hidden = true;
  journeyScreen.hidden = false;
  document.querySelector("#back-button").focus();
});

document.querySelector("#back-button").addEventListener("click", () => {
  journeyScreen.hidden = true;
  startScreen.hidden = false;
  document.querySelector("#play-button").focus();
});

window.addEventListener("resize", drawForest);
drawForest();
