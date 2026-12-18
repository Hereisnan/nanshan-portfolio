const $ = (s) => document.querySelector(s),
  group = $("#group"),
  trigger = $("#trigger"),
  menu = $("#menu"),
  box = $("dialog");

// 前四个分类显示在 Projects 菜单，每个项目依次填写标题和简介。
const pages = {
  "Game Development": [
    [
      "That Day I Had Three Dreams",
      "A pixel art narrative game in development. Three dreams lead an artist through memories as she writes Moon Boat.",
      "three-dreams.html",
    ],
    [
      "Moon Boat",
      "A hand-drawn point-and-click adventure about a writer, a photographer, and a story they make together about the stars.",
      "moon-boat.html",
    ],
    [
      "Branching RPG",
      "A Unity dialogue prototype where choices change your wisdom and courage, opening up new paths.",
    ],
  ],
  "Software Development": [
    [
      "IrrigMSU",
      "A Flutter app that helps Michigan farmers plan irrigation.",
      "https://www.canr.msu.edu/videos/msu-irrigation-scheduling-app-getting-started",
    ],
    [
      "Desktop Pet",
      "A little desktop companion built with Godot, with animated expressions and a music player.",
    ],
  ],
  UIUX: [
    [
      "MobileConductor",
      "Research and interface design for dispatchers and drivers.",
    ],
    [
      "ZenZiee",
      "Designing a quieter space for college students to spend time together online.",
    ],
  ],
  "For fun": [
    [
      "Tiny Greeting Card",
      "Pull a paper tab to bring two characters together and reveal a hidden message.",
    ],
    [
      "Winter Playlist",
      "An experiment in After Effects with falling snow and a color-changing title.",
    ],
  ],
  "Contact Me": [["Hi, all!", "Email:zishan.sierra@gmail.com. VGen:https://vgen.co/Nanshan"]],
};
Object.keys(pages)
  .slice(0, 4)
  .forEach((name, i) => {
    let b = document.createElement("button");
    b.textContent = name;
    b.style.setProperty("--i", i);
    menu.append(b);
  });
// 鼠标悬停展开，点击可固定菜单。
let timer,
  pinned = false;
function show(open) {
  clearTimeout(timer);
  menu.hidden = !open;
  trigger.setAttribute("aria-expanded", open);
  if (!open) pinned = false;
}
group.onpointerenter = (e) => {
  if (e.pointerType === "mouse") show(true);
};
group.onpointerleave = (e) => {
  if (e.pointerType === "mouse" && !pinned)
    timer = setTimeout(() => show(false), 160);
};
trigger.onclick = () => {
  pinned = !pinned;
  show(pinned);
};
group.onfocusout = (e) => {
  if (!group.contains(e.relatedTarget)) show(false);
};
document.onpointerdown = (e) => {
  if (!group.contains(e.target)) show(false);
};
document.onkeydown = (e) => {
  if (e.key === "Escape" && !menu.hidden) {
    show(false);
    trigger.focus();
  }
};
$("nav").onclick = (e) => {
  let b = e.target.closest("button");
  if (!b || b === trigger) return;
  if (menu.contains(b)) trigger.focus();
  show(false);
  $("#title").textContent = b.textContent;
  $("dialog section").replaceChildren();
  if (b.textContent.trim() === "Contact Me") {
    $("dialog section").innerHTML = `
      <div class="contact-content">

        <h3>Happy Winter Days!❅</h3>

        <p class="contact-intro">
          Thanks for stopping by! Feel free to explore my work
          or reach out if you'd like to chat, collaborate,
          or commission me.
        </p>

        <div class="contact-links">

          <div class="contact-row">
            <span>Email</span>
            <a href="mailto:zishan.sierra@gmail.com">
              zishan.sierra@gmail.com
            </a>
          </div>

          <div class="contact-row">
            <span>VGen</span>
            <a href="https://vgen.co/Nanshan"
              target="_blank"
              rel="noopener noreferrer">
              Nanshan ↗
            </a>
          </div>

          <div class="contact-row">
            <span>GitHub</span>
            <a href="https://github.com/Hereisnan"
              target="_blank"
              rel="noopener noreferrer">
              Hereisnan ↗
            </a>
          </div>

        </div>

      </div>
    `;

    box.showModal();
    return;
  }
  for (let [name, info, href] of pages[b.textContent]) {
    let h = document.createElement("h3"),
      p = document.createElement("p");
    if (href) {
      const link = document.createElement("a");
      link.href = href;
      if (link.origin !== location.origin) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.textContent = name;
      h.append(link);
    } else {
      h.textContent = name;
    }
    p.textContent = info;
    $("dialog section").append(h, p);
  }
  box.showModal();
};

$("#close").onclick = () => box.close();

box.onclick = (e) => {
  if (e.target === box) box.close();
};