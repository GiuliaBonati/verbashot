
/*
 * VerbaShot — Background Service Worker
 * Version: 0.2.0
 */

const OFFSCREEN_DOCUMENT = "src/offscreen.html";

let creatingOffscreen = null;

// Listen for messages from extension components
chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.type !== "AREA_SELECTED") {
    return;
  }

  if (!sender.tab || typeof sender.tab.windowId !== "number") {
    console.error("VerbaShot: Unable to identify the tab.");
    return;
  }

  handleAreaSelection(message, sender.tab).catch((error) => {
    console.error("VerbaShot: Screenshot failed.", error);
  });
});

// Create the offscreen document if necessary
async function ensureOffscreenDocument() {
  const documentUrl = chrome.runtime.getURL(OFFSCREEN_DOCUMENT);

  const contexts = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
    documentUrls: [documentUrl]
  });

  if (contexts.length > 0) {
    return;
  }

  // Prevent simultaneous document creation
  if (!creatingOffscreen) {
    creatingOffscreen = chrome.offscreen.createDocument({
      url: OFFSCREEN_DOCUMENT,
      reasons: ["BLOBS"],
      justification: "Crop user-selected screenshots."
    });
  }

  try {
    await creatingOffscreen;
  } finally {
    creatingOffscreen = null;
  }
}

// Capture, crop and download the screenshot
async function handleAreaSelection(message, tab) {
  const { x, y, width, height } = message.area;

  // Validate selection coordinates
  if (
    ![x, y, width, height].every(Number.isFinite) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new Error("Invalid selection coordinates.");
  }

  if (
    !Number.isFinite(message.viewportWidth) ||
    !Number.isFinite(message.viewportHeight) ||
    message.viewportWidth <= 0 ||
    message.viewportHeight <= 0
  ) {
    throw new Error("Invalid viewport dimensions.");
  }

  // Wait for the selection overlay to disappear
  await new Promise((resolve) => setTimeout(resolve, 150));

  // Verify that the selected tab is still active
  const activeTabs = await chrome.tabs.query({
    active: true,
    windowId: tab.windowId
  });

  if (activeTabs[0]?.id !== tab.id) {
    throw new Error("The selected tab is no longer active.");
  }

  // Capture the visible tab
  const imageDataUrl = await chrome.tabs.captureVisibleTab(
    tab.windowId,
    { format: "png" }
  );

  // Make sure the image processing document exists
  await ensureOffscreenDocument();

  // Send the image and coordinates for cropping
  const response = await chrome.runtime.sendMessage({
    type: "CROP_SCREENSHOT",
    imageDataUrl,
    area: message.area,
    viewportWidth: message.viewportWidth,
    viewportHeight: message.viewportHeight
  });

  if (!response?.success || !response.imageDataUrl) {
    throw new Error(
      response?.error || "Screenshot cropping failed."
    );
  }

  // Generate a unique filename
  const timestamp = Date.now();
  const filename = `VerbaShot_Area_${timestamp}.png`;

  // Download the cropped image
  await chrome.downloads.download({
    url: response.imageDataUrl,
    filename,
    saveAs: false
  });

  console.log("VerbaShot: Cropped screenshot saved.", filename);
}
