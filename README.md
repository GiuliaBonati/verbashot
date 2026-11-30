# VerbaShot

**Capture. Report. Localize.**

VerbaShot is an open-source Chrome extension designed to simplify screenshot capture and visual evidence collection during website localization quality assurance (LQA).

## The Problem

Localization specialists and QA reviewers often need to capture screenshots of linguistic, visual, and functional issues found on localized websites.

Managing this evidence manually can be time-consuming, especially when working across multiple languages, pages, and projects.

VerbaShot aims to streamline this workflow, starting with fast and flexible screenshot capture.

## Features

### Available in v0.2.0

- **Capture Full View:** Capture the visible area of the current browser tab and download it as a PNG.
- **Select Area:** Draw a selection rectangle to capture a specific portion of a webpage.
- **Cancel Selection:** Press Escape to cancel the selection process.
- **Automatic Downloads:** Save screenshots locally as PNG files.
- **Local Image Processing:** Crop screenshots using the Canvas API without uploading them to an external service.

## Installation

VerbaShot is currently available for local installation as an unpacked Chrome extension.

1. Download or clone this repository.
2. Open Google Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the repository folder containing `manifest.json`.
6. Pin VerbaShot to the Chrome toolbar for convenient access.

## How to Use

1. Open the webpage you want to review.
2. Click the VerbaShot extension icon.
3. Choose **Capture Full View** to capture the visible browser area, or **Select Area** to draw a rectangle around a specific issue.
4. If using Select Area, release the mouse button to capture the selected region. Press Escape to cancel.
5. Find the downloaded PNG in your browser's download location.


## Screenshots

### Extension Interface

VerbaShot provides two screenshot capture modes through
a simple Chrome extension popup.

![VerbaShot extension interface](docs/images/verbashot-popup.png)

### Selected Area Capture

Capture a specific region of a webpage to document
linguistic, visual, or functional localization issues.

![VerbaShot selected area capture](docs/images/verbashot-select-area.png)

*Demo screenshots captured on example.com.*

## Planned Features

Future versions may include:

- Organizing screenshots in project-specific Google Drive folders.
- Generating sequential filenames (`Screenshot_001.png`, `Screenshot_002.png`, etc.).
- Copying screenshot links to the clipboard.
- Inserting screenshot links into Google Sheets.
- Managing multiple localization QA projects.

These features are not yet implemented.

## Tech Stack

**Currently implemented:**
- JavaScript
- HTML & CSS
- Chrome Extensions Manifest V3
- Chrome Extension APIs
- HTML Canvas API

**Planned integrations:**
- Google Drive API
- Google Sheets API
- Google OAuth 2.0

## Project Status

**Version 0.2.0 — Functional prototype**

The current version supports full-view and selected-area screenshot capture. Both workflows have been tested locally.

VerbaShot remains under development and has not yet been validated for production use.

## Privacy

Screenshots are processed locally within the browser extension and downloaded to the user's device.

The current version does not integrate with external storage services or upload screenshots to a remote server.

Screenshots may contain confidential information. Users should review captured content before sharing it.

All public project examples and demonstration screenshots will use synthetic data.

## Author

**Giulia Bonati** — Localization Specialist & Localization Technology Enthusiast

[giuliabonati.com](https://giuliabonati.com)