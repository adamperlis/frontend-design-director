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
const filters = [...document.querySelectorAll("[data-filter]")];
const boxes = [get("trim"), get("edition")];
const detailInner = document.querySelector(".detail-inner");
const plateText = [...document.querySelectorAll(".plate > *")];
const narrow = matchMedia("(max-width: 740px)");

let scope = "pending";
let selection = "fold";
let mobileDetail = false;
let lastApproval = null;

function matches(proof, filter = scope) {
  if (filter === "all") return true;
  return filter === (proof.approved ? "approved" : "pending");
}

function setProofState(element, proof) {
  element.dataset.state = proof.approved
    ? "approved"
    : proof.blocked
      ? "blocked"
      : "pending";
  element.textContent = {
    approved: "Approved",
    blocked: "Blocked",
    pending: "Needs review",
  }[element.dataset.state];
}

function activeFilter() {
  return filters.find((button) => button.dataset.filter === scope);
}

function visibleRow(id) {
  return rows.find((row) => row.dataset.id === id && matches(proofs[id]));
}

function render() {
  const counts = { all: rows.length, pending: 0, approved: 0 };
  for (const row of rows) {
    const proof = proofs[row.dataset.id];
    counts[proof.approved ? "approved" : "pending"] += 1;
    row.closest("li").hidden = !matches(proof);
    row.setAttribute("aria-pressed", String(selection === row.dataset.id));
    setProofState(row.querySelector(".state"), proof);
  }
  for (const button of filters) {
    const filter = button.dataset.filter;
    button.setAttribute("aria-pressed", String(scope === filter));
    button.querySelector("span").textContent = counts[filter];
  }
  const countLabel = `${counts[scope]} of ${rows.length} proofs`;
  if (get("result-count").textContent !== countLabel)
    get("result-count").textContent = countLabel;
  get("empty").hidden = counts[scope] > 0;
  if (counts[scope] === 0) {
    get("empty-message").textContent =
      scope === "approved"
        ? "No approved proofs yet."
        : "Nothing left to review.";
  }
  const showMobileDetail = narrow.matches && mobileDetail;
  get("queue").hidden = showMobileDetail;
  get("detail").hidden = narrow.matches && !showMobileDetail;
  document.querySelector(".skip").href = showMobileDetail
    ? "#proof-title"
    : "#queue-title";
  get("undo").hidden = lastApproval === null;
  get("back").hidden = !showMobileDetail;
  detailInner.hidden = !selection;
  get("no-selection").hidden = !!selection;
  if (!selection) return;

  const proof = proofs[selection];
  get("proof-title").textContent = proof.title;
  get("proof-rev").textContent = proof.revision;
  get("caption").textContent = proof.caption;
  setProofState(get("detail-state"), proof);
  document.querySelector(".proof").dataset.proof = selection;
  plateText.forEach((part, index) => {
    part.textContent = proof.artwork[index];
  });
  get("blocker").hidden = !proof.blocked;
  get("checks").disabled = proof.approved;
  boxes.forEach((input, index) => {
    input.checked = proof.checks[index];
  });
  const ready = proof.checks.every(Boolean);
  get("approve").disabled = proof.approved || proof.blocked || !ready;
  get("approve").textContent = proof.approved ? "Approved" : "Approve proof";
  get("hint").textContent = proof.approved
    ? "This proof passed review."
    : proof.blocked
      ? "Approval blocked by missing permission."
      : ready
        ? "Ready for approval."
        : "Verify both checks to approve.";
}

for (const button of rows) {
  button.addEventListener("click", () => {
    selection = button.dataset.id;
    mobileDetail = narrow.matches;
    render();
    get("proof-title").focus();
  });
}
boxes.forEach((input, index) => {
  input.addEventListener("change", () => {
    proofs[selection].checks[index] = input.checked;
    render();
  });
});
get("approve").addEventListener("click", () => {
  const proof = proofs[selection];
  proof.approved = true;
  lastApproval = selection;
  mobileDetail = false;
  if (!matches(proof)) {
    selection =
      rows.find((row) => matches(proofs[row.dataset.id]))?.dataset.id ?? null;
  }
  render();
  get("status").textContent = `${proof.title} moved to Approved.`;
  get("undo").focus();
});
get("undo").addEventListener("click", () => {
  const restored = lastApproval;
  const proof = proofs[restored];
  proof.approved = false;
  lastApproval = null;
  if (!mobileDetail && matches(proof)) selection = restored;
  else if (selection === restored && !matches(proof)) selection = null;
  render();
  get("status").textContent = `${proof.title} returned to review. Checks kept.`;
  (visibleRow(restored) ?? activeFilter()).focus();
});
function setScope(next) {
  scope = next;
  if (!selection || !matches(proofs[selection])) {
    selection =
      rows.find((row) => matches(proofs[row.dataset.id]))?.dataset.id ?? null;
  }
  render();
}

for (const button of filters)
  button.addEventListener("click", () => setScope(button.dataset.filter));
get("clear").addEventListener("click", () => {
  setScope("all");
  activeFilter().focus();
});
get("back").addEventListener("click", () => {
  mobileDetail = false;
  render();
  (visibleRow(selection) ?? activeFilter()).focus();
});
narrow.addEventListener("change", () => {
  const focus = document.activeElement;
  mobileDetail = narrow.matches && !!selection && get("detail").contains(focus);
  if (!narrow.matches && focus === get("back")) get("proof-title").focus();
  render();
});
render();
get("fallback").hidden = true;
document.querySelector(".skip").hidden = false;
