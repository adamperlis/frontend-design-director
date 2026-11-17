import signal from "./demos/signal.html?raw";
import release from "./demos/release.html?raw";
import split from "./demos/split.html?raw";
import command from "./demos/command.html?raw";
import priority from "./demos/priority.html?raw";
import notice from "./demos/notice.html?raw";
import reveal from "./demos/reveal.html?raw";
import disclosure from "./demos/disclosure.html?raw";

const entries = [
  {
    id: "signal",
    title: "Signal plot",
    category: "Data",
    input: "Slide",
    note: "Inspect a week of readings",
    usage:
      "Use for a compact chart with one selected time point. Replace the sample readings and date labels.",
    source: signal,
  },
  {
    id: "release",
    title: "Release switch",
    category: "Controls",
    input: "Press",
    note: "Change visibility",
    usage:
      "Use for a reversible two-state setting. Keep the switch label stable and announce the resulting visibility.",
    source: release,
  },
  {
    id: "split",
    title: "Split view",
    category: "Controls",
    input: "Slide",
    note: "Compare two treatments",
    usage:
      "Use when both treatments have the same framing. Replace the example layers and update their accessible labels.",
    source: split,
  },
  {
    id: "command",
    title: "Command finder",
    category: "Navigation",
    input: "Type",
    note: "Search and select an action",
    usage:
      "Use to find actions when labels are known. Hook the sample selection to your real commands.",
    source: command,
  },
  {
    id: "priority",
    title: "Priority list",
    category: "Controls",
    input: "Drag",
    note: "Reorder the next steps",
    usage:
      "Use for a short ordered list. Keep the up/down controls available alongside drag.",
    source: priority,
  },
  {
    id: "notice",
    title: "Undo notice",
    category: "Feedback",
    input: "Press",
    note: "Reverse a completed action",
    usage:
      "Use for an immediately reversible action. Keep the undo action in reach and restore focus to the item.",
    source: notice,
  },
  {
    id: "reveal",
    title: "Section reveal",
    category: "Motion",
    input: "Scroll",
    note: "Introduce the next section",
    usage:
      "Use for editorial transitions. Keep all content visible when reduced motion is requested.",
    source: reveal,
  },
  {
    id: "disclosure",
    title: "Foldout notes",
    category: "Motion",
    input: "Press",
    note: "Open supporting details",
    usage:
      "Use for optional details that should stay close to the main content. The native disclosure handles keyboard operation.",
    source: disclosure,
  },
];

const byId = (id) => document.getElementById(id);
const search = byId("search");
const gesture = byId("gesture");
const grid = byId("grid");
const filters = byId("filters");
const dialog = byId("source-dialog");
const code = byId("code");
const copy = byId("copy");
const download = byId("download");
const cards = [];
let active = "All";
let sourceUrl;

for (const entry of entries) {
  const card = byId("card").content.firstElementChild.cloneNode(true);
  card.id = entry.id;
  card.querySelector("h2").textContent = entry.title;
  card.querySelector(".card-foot p").textContent =
    `${entry.input} · ${entry.note}`;
  const iframe = document.createElement("iframe");
  iframe.title = `${entry.title} live demo`;
  iframe.sandbox = "allow-scripts";
  iframe.srcdoc = entry.source;
  card.querySelector(".stage").append(iframe);
  const source = card.querySelector(".source");
  source.setAttribute("aria-label", `View source for ${entry.title}`);
  source.addEventListener("click", () => showSource(entry));
  grid.append(card);
  cards.push({ card, entry });
}

const choices = [
  "All",
  "Data",
  "Controls",
  "Navigation",
  "Feedback",
  "Motion",
].map((label) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", () => {
    active = label;
    update();
  });
  filters.append(button);
  return { label, button };
});

function update() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const { card, entry } of cards) {
    const corpus =
      `${entry.title} ${entry.category} ${entry.input} ${entry.note}`.toLowerCase();
    const matches =
      (active === "All" || entry.category === active) &&
      (gesture.value === "All" || entry.input === gesture.value) &&
      terms.every((term) => corpus.includes(term));
    card.hidden = !matches;
    if (matches) visible += 1;
  }
  for (const { label, button } of choices) {
    button.setAttribute("aria-pressed", String(active === label));
  }
  byId("result-status").textContent =
    `${visible} of ${entries.length} components`;
  grid.classList.toggle("featured", visible === entries.length);
  byId("empty").hidden = visible > 0;
}

function showSource(entry) {
  byId("source-title").textContent = entry.title;
  byId("usage").textContent = entry.usage;
  byId("copy-status").textContent = "";
  code.value = entry.source.trim();
  code.scrollTop = 0;
  code.scrollLeft = 0;
  sourceUrl = URL.createObjectURL(
    new Blob([code.value], { type: "text/html" }),
  );
  download.href = sourceUrl;
  download.download = `switchyard-${entry.id}.html`;
  dialog.showModal();
}
byId("close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  URL.revokeObjectURL(sourceUrl);
  download.removeAttribute("href");
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(code.value);
    byId("copy-status").textContent = "Copied.";
  } catch {
    code.select();
    byId("copy-status").textContent =
      "Source selected. Use your copy shortcut.";
  }
});
search.addEventListener("input", update);
gesture.addEventListener("change", update);
byId("clear").addEventListener("click", () => {
  active = "All";
  search.value = "";
  gesture.value = "All";
  update();
  search.focus();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !dialog.open &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey &&
    !event.target.closest("input, textarea, [contenteditable]")
  ) {
    event.preventDefault();
    search.focus();
  }
});
byId("toolbar").hidden = false;
update();
