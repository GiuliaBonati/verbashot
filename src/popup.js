
/*
 * VerbaShot — Popup Controller
 * Version: 0.2.0
 */

// Get popup elements
const captureButton = document.getElementById("capture-btn");
const selectAreaButton = document.getElementById("select-area-btn");
const statusMessage = document.getElementById("status");

// Capture the entire visible tab
captureButton.addEventListener("click", async () => {
  captureButton.disabled = true;
  selectAreaButton.disabled = true;
  statusMessage.textContent = "Capturing screenshot...";

  try {
    const imageDataUrl = await chrome.tabs.captureVisibleTab(
      undefined,
      { format: "png" }
    );

    const timestamp = Date.now();
    const filename = `VerbaShot_${timestamp}.png`;

    await chrome.downloads.download({
      url: imageDataUrl,
      filename,
      saveAs: false
    });

    statusMessage.textContent = "Screenshot saved successfully!";

  } catch (error) {
    console.error("VerbaShot capture error:", error);
    statusMessage.textContent = `Error: ${error.message}`;

  } finally {
    captureButton.disabled = false;
    selectAreaButton.disabled = false;
  }
});

// Start area selection
selectAreaButton.addEventListener("click", async () => {
  captureButton.disabled = true;
  selectAreaButton.disabled = true;
  statusMessage.textContent = "Starting area selection...";

  try {
    // Find the active tab
    const tabs = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    const activeTab = tabs[0];

    if (!activeTab?.id) {
      throw new Error("No active tab found.");
    }

    // Inject the selection script into the page
    await chrome.scripting.executeScript({
      target: { tabId: activeTab.id },
      files: ["src/selection.js"]
    });

    // Close the popup to allow mouse interaction
    window.close();

  } catch (error) {
    console.error("VerbaShot selection error:", error);
    statusMessage.textContent = `Error: ${error.message}`;

    captureButton.disabled = false;
    selectAreaButton.disabled = false;
  }
});
