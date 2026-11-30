# VerbaShot | Portfolio Case Study

## Project Overview

- **Project:** VerbaShot
- **Category:** Localization Technology & Engineering
- **Version:** 0.2.0
- **Project type:** Independent portfolio project
- **Status:** Functional prototype
- **Author:** Giulia Bonati

## 1. The Problem

Localization Quality Assurance often requires linguistic reviewers to capture screenshots of translation, layout, and functional issues.

Switching between browser windows, screenshot tools, and reporting platforms introduces repetitive manual steps into the review process.

VerbaShot was conceived to explore how lightweight browser automation could simplify this workflow.

## 2. The Solution

VerbaShot is a Chrome extension that enables localization professionals to capture visual evidence directly from a webpage.

The current version supports two capture modes:

- Full-view screenshot capture.
- Interactive selected-area screenshot capture.

Screenshots are processed locally and automatically downloaded as PNG files.

## 3. Technical Implementation

The extension was developed using:

- JavaScript
- HTML and CSS
- Chrome Extension Manifest V3
- Chrome Extensions APIs
- Canvas API
- Git and GitHub
- Visual Studio Code

The implementation uses a background service worker, an interactive selection overlay, and an offscreen document for image processing.

## 4. Development and Testing

Development followed an incremental approach, with functional testing, debugging, regression testing, code cleanup, and documentation.

Testing covered:

- Full-view screenshot capture.
- Selected-area screenshot capture.
- Cropping accuracy.
- Selection cancellation.
- PNG downloads.
- Regression testing.
- Documentation and visual QA.

All final manual functional tests passed.

## 5. Results

The project delivered a working browser extension capable of capturing and cropping screenshots without requiring a separate screenshot application.

Project deliverables include:

- Functional Chrome extension.
- Documented source code.
- Installation and usage instructions.
- Demonstration screenshots.
- Version-controlled GitHub repository.
- Published GitHub release.

Quantitative productivity improvements have not yet been measured.

## 6. Skills Developed

- Localization workflow analysis
- Browser automation
- JavaScript fundamentals
- Event-driven programming
- Asynchronous message handling
- API integration fundamentals
- Software debugging
- Functional and regression testing
- Git version control
- Technical documentation
- Release management

## 7. Limitations and Future Development

VerbaShot is a functional prototype and has not undergone production-level validation.

An intermittent asynchronous messaging error observed during development could not be reproduced during final testing. Its root cause remains unconfirmed.

Future development may include:

- Google Drive integration.
- Google Sheets integration.
- Project-based screenshot organization.
- Automated file naming.
- Clipboard link sharing.
- Structured LQA reporting workflows.

## 8. Project Links

- Repository: https://github.com/GiuliaBonati/verbashot
- Release: https://github.com/GiuliaBonati/verbashot/releases/tag/v0.2.0
- Author website: https://giuliabonati.com

All demonstration materials use public, non-confidential content.