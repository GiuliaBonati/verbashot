
/*
 * VerbaShot — Area Selection
 * Version: 0.2.0
 */

(() => {
  // Prevent duplicate selection overlays
  if (document.getElementById("verbashot-overlay")) {
    return;
  }

  // Create the overlay
  const overlay = document.createElement("div");
  overlay.id = "verbashot-overlay";

  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "2147483647",
    cursor: "crosshair",
    backgroundColor: "rgba(0, 0, 0, 0.15)",
    userSelect: "none",
    touchAction: "none"
  });

  // Create the selection rectangle
  const selectionBox = document.createElement("div");

  Object.assign(selectionBox.style, {
    position: "absolute",
    border: "2px dashed #3478d4",
    backgroundColor: "rgba(52, 120, 212, 0.15)",
    display: "none",
    pointerEvents: "none",
    boxSizing: "border-box"
  });

  overlay.appendChild(selectionBox);
  document.documentElement.appendChild(overlay);

  let startX = 0;
  let startY = 0;
  let isSelecting = false;

  // Remove the overlay and event listeners
  function cleanup() {
    overlay.remove();
    document.removeEventListener("keydown", handleKeydown);
  }

  // Cancel selection with Escape
  function handleKeydown(event) {

  if (event.key === "Escape") {
    isSelecting = false;
    cleanup();
  }
}

  document.addEventListener("keydown", handleKeydown);

  // Start selection
  overlay.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    event.preventDefault();

    isSelecting = true;
    startX = event.clientX;
    startY = event.clientY;

    overlay.setPointerCapture(event.pointerId);
    selectionBox.style.display = "block";
  });

  // Update rectangle during dragging
  overlay.addEventListener("pointermove", (event) => {
    if (!isSelecting) return;

    const x = Math.min(startX, event.clientX);
    const y = Math.min(startY, event.clientY);
    const width = Math.abs(event.clientX - startX);
    const height = Math.abs(event.clientY - startY);

    Object.assign(selectionBox.style, {
      left: `${x}px`,
      top: `${y}px`,
      width: `${width}px`,
      height: `${height}px`
    });
  });

  // Complete selection
  overlay.addEventListener("pointerup", (event) => {
    if (!isSelecting) return;

    isSelecting = false;

    const x = Math.min(startX, event.clientX);
    const y = Math.min(startY, event.clientY);
    const width = Math.abs(event.clientX - startX);
    const height = Math.abs(event.clientY - startY);

    // Remove the overlay before screenshot capture
    cleanup();

    // Ignore selections that are too small
    if (width < 10 || height < 10) {
      return;
    }

    // Send coordinates and viewport dimensions
    chrome.runtime.sendMessage({
      type: "AREA_SELECTED",
      area: { x, y, width, height },
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight
    });
  });

  // Cancel if the pointer interaction is interrupted
  overlay.addEventListener("pointercancel", () => {
    isSelecting = false;
    cleanup();
  });
})();
