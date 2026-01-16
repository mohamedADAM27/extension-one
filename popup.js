const colorSelect = document.getElementById("colorSelect");
const customColor = document.getElementById("customColor");
const applyBtn = document.getElementById("applyBtn");

const getChosenColor = () => customColor.value || colorSelect.value;

applyBtn.addEventListener("click", async () => {
  const color = getChosenColor();
  // Send the selected color to the active tab to update the background.
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  await chrome.tabs.sendMessage(tab.id, { type: "SET_BACKGROUND", color });
});

customColor.addEventListener("input", () => {
  // Keep select in sync with custom color without triggering message.
  colorSelect.value = "";
});


