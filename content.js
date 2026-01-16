// Listen for messages from the popup to set the page background.
chrome.runtime.onMessage.addListener((message) => {
  if (message?.type !== "SET_BACKGROUND") return;

  const color = message.color || "#ffffff";
  document.documentElement.style.backgroundColor = color;
  document.body && (document.body.style.backgroundColor = color);
});


