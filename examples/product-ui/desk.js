const proofs = {
  fold: {
    title: "Fold No. 4 sleeve",
    revision: "Proof 01 / Revision 03",
    caption: "Sample sleeve artwork · order edition 04 / proof edition 04",
    artwork: ["FOLD", "04", "FOLD"],
    blocked: false,
    checks: [false, false],
    approved: false,
  },
  press: {
    title: "Spring press sheet",
    revision: "Proof 02 / Revision 02",
    caption: "Sample editorial artwork · order edition 02 / proof edition 02",
    artwork: ["PRESS", "02", "SPRING"],
    blocked: true,
    checks: [false, false],
    approved: false,
  },
};
const get = (id) => document.getElementById(id);
const rows = [...document.querySelectorAll(".record")];
const boxes = [get("trim"), get("edition")];
const detailInner = document.querySelector(".detail-inner");
const plateText = [...document.querySelectorAll(".plate > *")];
const narrow = matchMedia("(max-width: 740px)");
let selection = "fold";
let mobileDetail = false;
let lastApproval = null;
let origin = "fold";

const matches = (proof) =>
  get("filter").value === "all" ||
  (get("filter").value === "approved" ? proof.approved : !proof.approved);

function render() {
  let visibleCount = 0;
  for (const row of rows) {
    const proof = proofs[row.dataset.id];
    const visible = matches(proof);
    if (visible) visibleCount += 1;
    row.closest("li").hidden = !visible;
    row.setAttribute("aria-pressed", String(selection === row.dataset.id));
    row.querySelector(".state").textContent = proof.approved
      ? "Approved"
      : "Needs review";
    row.querySelector(".state").classList.toggle("positive", proof.approved);
  }
  const countLabel = `${visibleCount} of ${rows.length} proofs`;
  if (get("result-count").textContent !== countLabel)
    get("result-count").textContent = countLabel;
  get("empty").hidden = visibleCount > 0;
  get("queue").hidden = narrow.matches && mobileDetail;
  get("detail").hidden = narrow.matches && !mobileDetail;
  document.querySelector(".skip").href =
    narrow.matches && mobileDetail ? "#proof-title" : "#queue-title";
  get("undo").hidden = lastApproval === null;
  get("back").hidden = !narrow.matches || !mobileDetail;
  detailInner.hidden = !selection;
  get("no-selection").hidden = !!selection;
  if (!selection) return;
  const proof = proofs[selection];
  get("proof-title").textContent = proof.title;
  get("proof-rev").textContent = proof.revision;
  get("caption").textContent = proof.caption;
  plateText.forEach((part, index) => {
    part.textContent = proof.artwork[index];
  });
  get("blocker").hidden = !proof.blocked;
  get("checks").disabled = proof.approved;
  boxes.forEach((input, index) => {
    input.checked = proof.checks[index];
  });
  get("approve").disabled =
    proof.approved || proof.blocked || !proof.checks.every(Boolean);
  get("hint").textContent = proof.approved
    ? "Approved in this sample workspace."
    : proof.blocked
      ? "Approval blocked by missing permission."
      : proof.checks.every(Boolean)
        ? "Ready for approval."
        : "Verify both checks to approve.";
}

for (const button of rows)
  button.addEventListener("click", () => {
    selection = origin = button.dataset.id;
    mobileDetail = narrow.matches;
    render();
    get("proof-title").focus();
  });
boxes.forEach((input, index) =>
  input.addEventListener("change", () => {
    proofs[selection].checks[index] = input.checked;
    render();
  }),
);
get("approve").addEventListener("click", () => {
  const proof = proofs[selection];
  proof.approved = true;
  lastApproval = selection;
  get("status").textContent = `${proof.title} approved.`;
  render();
  get("undo").focus();
});
function visibleRow(id) {
  return rows.find((row) => row.dataset.id === id && !row.closest("li").hidden);
}
get("undo").addEventListener("click", () => {
  const restored = lastApproval;
  const proof = proofs[restored];
  proof.approved = false;
  lastApproval = null;
  get("status").textContent = `${proof.title} returned to review. Checks kept.`;
  render();
  if (selection === restored && !get("detail").hidden) {
    get("approve").focus();
  } else if (narrow.matches && mobileDetail) {
    get("proof-title").focus();
  } else {
    (visibleRow(restored) ?? get("filter")).focus();
  }
});
function filter() {
  if (selection && !matches(proofs[selection])) selection = null;
  render();
}
get("filter").addEventListener("change", filter);
get("clear").addEventListener("click", () => {
  get("filter").value = "all";
  filter();
  get("filter").focus();
});
get("back").addEventListener("click", () => {
  mobileDetail = false;
  if (selection && !matches(proofs[selection])) selection = null;
  render();
  (visibleRow(origin) ?? get("filter")).focus();
});
narrow.addEventListener("change", () => {
  if (narrow.matches)
    mobileDetail =
      get("detail").contains(document.activeElement) && !!selection;
  else if (get("back") === document.activeElement) get("proof-title").focus();
  render();
});
render();
get("fallback").hidden = true;
document.querySelector(".skip").hidden = false;
