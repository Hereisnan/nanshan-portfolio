// 首页像素角色。把这个文件放在 index.html 旁边，使用 defer 加载。
(() => {
  const canvas = document.querySelector("#mascot");
  const pet = document.querySelector("#pet");
  const ctx = canvas.getContext("2d");
  const sheet = new Image();

  // 左右各延伸几个角色宽度。1 到 2 之间都可以试试。
  const LOOK_RANGE = 1.5;
  const IDLE_MS = 1100;
  const BLINK_MS = 130;
  const PEN_PREP_MS = 50;
  const PEN_HOLD_MS = 1700;
  const PEN_RETURN_MS = 50;

  const size = 32;
  canvas.width = canvas.height = size;
  canvas.style.imageRendering = "pixelated";
  ctx.imageSmoothingEnabled = false;
  pet.setAttribute("aria-label", "Show Nanshan’s pencil");
  pet.style.cursor = "default";
  canvas.style.cursor = "pointer";

  // [列, 行]，从 0 开始
  const frames = {
    up: [1, 3], down: [2, 3],
    blinkUp: [0, 3], blinkDown: [3, 3],
    smile: [1, 5], left: [2, 5], right: [3, 5], frown: [4, 5],
    raise: [5, 3], pen: [4, 3],
  };

  let up = true;
  let blinking = false;
  let zone = "idle";
  let expression = "smile";
  let action = null;
  let previous = "";
  let pointer = null;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  function render() {
    let pose = up ? "up" : "down";
    if (blinking) pose = up ? "blinkUp" : "blinkDown";
    if (zone !== "idle") pose = zone === "body" ? expression : zone;
    if (action) pose = action;
    if (pose === previous) return;
    previous = pose;
    const [col, row] = frames[pose];
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(sheet, col * size, row * size, size, size, 0, 0, size, size);
  }

  function setZone(next) {
    if (next === zone) return;
    zone = next;
    blinking = false;
    // 只在进入人物区域的瞬间抽一次，鼠标在身上移动时表情不变。
    if (zone === "body") expression = Math.random() < 0.5 ? "smile" : "frown";
    render();
  }

  function updateZone() {
    if (!pointer || document.querySelector("dialog[open]")) return setZone("idle");
    const { x, y } = pointer;
    const r = canvas.getBoundingClientRect();
    if (y < r.top || y >= r.bottom) return setZone("idle");
    if (x >= r.left && x < r.right) return setZone("body");
    const reach = r.width * LOOK_RANGE;
    if (x >= r.left - reach && x < r.left) return setZone("left");
    if (x >= r.right && x < r.right + reach) return setZone("right");
    setZone("idle");
  }

  function resetPointer() {
    pointer = null;
    setZone("idle");
  }

  function scheduleBlink() {
    setTimeout(() => {
      if (!action && zone === "idle" && !reduced.matches) {
        blinking = true;
        render();
        setTimeout(() => {
          blinking = false;
          render();
        }, BLINK_MS);
      }
      scheduleBlink();
    }, 2500 + Math.random() * 3500);
  }

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function showPen(event) {
    // 鼠标必须点到角色，键盘 Enter / Space 也可触发。
    if (action || (event.detail !== 0 && event.target !== canvas)) return;
    blinking = false;
    if (!reduced.matches) {
      action = "raise";
      render();
      await wait(PEN_PREP_MS);
    }
    action = "pen";
    render();
    await wait(PEN_HOLD_MS);
    if (!reduced.matches) {
      action = "raise";
      render();
      await wait(PEN_RETURN_MS);
    }
    action = null;
    updateZone();
    render();
  }

  sheet.onload = () => {
    render();
    setInterval(() => {
      if (action || zone !== "idle" || reduced.matches) return;
      up = !up;
      render();
    }, IDLE_MS);
    scheduleBlink();

    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch") return resetPointer();
      pointer = { x: event.clientX, y: event.clientY };
      updateZone();
    });
    window.addEventListener("resize", updateZone);
    window.addEventListener("scroll", updateZone, { passive: true });
    window.addEventListener("blur", resetPointer);
    document.documentElement.addEventListener("pointerleave", resetPointer);
    document.addEventListener("pointercancel", resetPointer);
    pet.addEventListener("click", showPen);
  };

  sheet.onerror = () => console.error("找不到精灵表，请检查 assets/images/artist-sprite.png");
  sheet.src = "assets/images/artist-sprite.png";
})();
