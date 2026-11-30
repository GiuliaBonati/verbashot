
/*
 * VerbaShot — Offscreen Image Processing
 * Version: 0.2.0
 */

// Listen for crop requests from the extension
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "CROP_SCREENSHOT") {
    return;
  }

  cropScreenshot(message)
    .then((croppedImage) => {
      sendResponse({
        success: true,
        imageDataUrl: croppedImage
      });
    })
    .catch((error) => {
      console.error("VerbaShot crop error:", error);

      sendResponse({
        success: false,
        error: error.message
      });
    });

  // Keep the message channel open for async processing
  return true;
});

// Crop the screenshot using Canvas
async function cropScreenshot(message) {
  const { imageDataUrl, area } = message;

  // Load the screenshot as an image
  const image = new Image();

  await new Promise((resolve, reject) => {
    image.onload = () => {
      resolve();
    };

    image.onerror = () => {
      reject(new Error("Screenshot image failed to load."));
    };

    image.src = imageDataUrl;
  });

  // Convert CSS pixels to image pixels
  const scaleX = image.naturalWidth / message.viewportWidth;
  const scaleY = image.naturalHeight / message.viewportHeight;

  const x = Math.round(area.x * scaleX);
  const y = Math.round(area.y * scaleY);
  const width = Math.round(area.width * scaleX);
  const height = Math.round(area.height * scaleY);

  // Create a canvas with the selected dimensions
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  // Draw only the selected part of the screenshot
  context.drawImage(
    image,
    x, y, width, height,
    0, 0, width, height
  );

  // Export the cropped area as PNG
  const croppedDataUrl = canvas.toDataURL("image/png");

  return croppedDataUrl;
}
