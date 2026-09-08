# SenangWebs One (SWO)

SenangWebs One (SWO) is a versatile, embeddable web development environment that provides a live HTML/CSS/JS code editor, a real-time preview pane, and an integrated console. It's designed for quick prototyping, live demonstrations, and educational purposes, allowing users to see their code changes reflected instantly.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs One Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-one/master/swo_preview.png)

## Features

- **Live Code Editor:** A rich editing experience with syntax highlighting, auto-completion, and modern editor features.
- **Real-time Preview:** Instantly see changes to HTML, CSS, and JavaScript in a sandboxed iframe with automatic refresh on code changes.
- **Integrated Console:** Captures `console.log`, `console.error`, `console.warn`, `console.info`, and `console.debug` from the preview iframe and displays them within the SWO interface.
- **Error Handling:** Automatically captures unhandled JavaScript errors and promise rejections from the preview.
- **Responsive Device Toggles:** Quickly switch preview dimensions to simulate desktop (100%), tablet (1070px), and mobile (390px × 844px) views.
- **Resizable Panes:** Adjust the layout by dragging resize handles between editor/preview and preview/console panes.
- **Code Formatting:** Built-in "Format" button using js-beautify for HTML formatting.
- **Persistent Code:** Automatically saves code to `localStorage` when a stable storage key is provided, for continuity across sessions.
- **Toggle UI Elements:** Show/hide the code editor and console panes independently for flexible layouts.
- **Open in New Tab:** Preview your creation in a full browser tab with popup handling.
- **Easy Integration:** Initialize via simple data attributes or JavaScript constructor.
- **Multiple Instances:** Run multiple isolated SWO editors on the same page; each console only receives messages from its own preview.
- **Modern Look & Feel:** Styled with a clean, dark theme optimized for coding.

## Examples

1. [https://github.com/a-hakim/senangwebs-one/tree/master/examples/index-auto-init.html](https://github.com/a-hakim/senangwebs-one/blob/master/examples/index-auto-init.html)
2. [https://github.com/a-hakim/senangwebs-one/tree/master/examples/index-js-init.html](https://github.com/a-hakim/senangwebs-one/blob/master/examples/index-js-init.html)

## Installation

### Using a CDN (Recommended)

For the quickest setup, include SenangWebs One's CSS and JavaScript files from unpkg:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My SWO Project</title>

    <!-- SWO Library CSS -->
    <link rel="stylesheet" href="https://unpkg.com/senangwebs-one@latest/dist/swo.min.css" />

    <style>
      html, body { height: 100%; margin: 0; overflow: hidden; }
      #my-swo-editor { height: 100vh; }
    </style>
  </head>
  <body>
    <div id="my-swo-editor" data-swo>
      <!-- SWO will populate this -->
    </div>

    <!-- SWO Library JS (includes js-beautify and icons) -->
    <script src="https://unpkg.com/senangwebs-one@latest/dist/swo.min.js"></script>
  </body>
</html>
```

That's it! No additional dependencies needed.

### Building from Source

If you prefer to host files locally or customize the build:

```bash
git clone <repository-url>
cd senangwebs-one
npm install
npm run build
```

This generates `dist/swo.min.js` and `dist/swo.min.css`.

## Usage

SWO can be initialized in two ways:

### 1. Using Data Attributes (Auto-Initialization)

Simply add the `data-swo` attribute to a container element. SWO will automatically find and initialize itself on this element when the page loads.

```html
<div
  id="editor-container"
  data-swo
  data-swo-storage-key="my-project-code"
  style="height: 600px; border: 1px solid #ccc;"
>
  <!-- SWO will populate this -->
</div>
```

**Available Data Attributes:**

- `data-swo`: (Required) Marks the container element for SWO initialization.
- `data-swo-code`: (Optional) A string of HTML code to load initially. If not provided, default demo code is used.
  _Note: For complex initial code, JavaScript initialization is recommended._
- `data-swo-storage-key`: (Optional) A stable `localStorage` key for draft persistence. **If not provided, persistence is disabled.** (A saved draft always takes precedence over `data-swo-code` unless `resetOnLoad` is set.)

### 2. Using JavaScript Initialization

For more control, you can initialize SWO programmatically.

```html
<div id="my-custom-editor" style="height: 100vh;"></div>

<script src="https://unpkg.com/senangwebs-one@latest/dist/swo.min.js"></script>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    // Simple inline code (for basic content)
    new SWO("#my-custom-editor", {
      code: "<h1>Hello World!</h1><p>Edit me!</p>",
      storageKey: "my-project-code",
    });
  });
</script>
```

> **Important:** When using inline code strings, avoid including complete HTML documents with closing tags like `</body>`, `</script>`, or `</html>`. Some dev servers (like Live Server) may misinterpret these tags and inject code into your JavaScript, causing syntax errors. For complex HTML with script tags, use the fetch approach below.

For complex initial code (especially with `<script>` tags), fetch from a separate file:

```html
<script>
  document.addEventListener("DOMContentLoaded", async function () {
    const response = await fetch("./my-template.html");
    const initialCode = await response.text();

    new SWO("#my-custom-editor", {
      code: initialCode,
      storageKey: "my-project-code",
    });
  });
</script>
```

**Constructor:**

`new SWO(targetElementOrSelector, options)`

- `targetElementOrSelector`: A DOM element or a CSS selector string for the container where SWO will be rendered.
- `options` (Object, Optional):
  - `code` (String | null): Initial HTML code to load into the editor when no saved draft exists. Defaults to a demo HTML structure with interactive examples. An explicit empty string is preserved as an empty document.
  - `storageKey` (String | null): Stable `localStorage` key used to save and restore editor drafts. **Persistence is disabled when omitted.** When a saved draft exists, it takes precedence over `code` on load.
  - `resetOnLoad` (Boolean, default `false`): Ignore any saved draft and start from `code` (or the demo). Use this to intentionally re-seed a template.
  - `preserveConsole` (Boolean, default `false`): Keep console output across preview refreshes. By default the console clears whenever the preview re-runs.
  - `assetBaseURL` (String): Base URL used to resolve relative assets (images, stylesheets, scripts) in previews. Defaults to the host page's document base URI.

Only one live SWO instance is allowed per target element. Constructing a new
instance on the same element destroys the previous one first, so UI, listeners,
timers, and preview resources are never duplicated.

## Public Methods

After creating an SWO instance, you can call these methods programmatically:

```javascript
const editor = new SWO("#my-editor", { code: "<h1>Hello World</h1>" });

// Update the preview manually
editor.updatePreview();

// Format the code in the editor
editor.formatCode();

// Open preview in new tab
editor.openPreviewInNewTab();

// Toggle UI elements
editor.toggleCodeEditor();
editor.toggleConsole();

// Change device preview size
editor.resizePreviewDevice("768px", "1024px"); // Custom size
editor.resizePreviewDevice("100%", "100%"); // Desktop
editor.resizePreviewDevice("1070px", "100%"); // Tablet
editor.resizePreviewDevice("390px", "844px"); // Mobile

// Inspect or replace the document
const code = editor.getCode();
editor.setCode("<h1>Replaced</h1>"); // Updates the preview too

// Clean up the instance
editor.destroy();
```

**Available Methods:**

- `updatePreview()`: Manually refresh the preview iframe
- `formatCode()`: Format the HTML code using js-beautify (requires js-beautify library)
- `openPreviewInNewTab()`: Open current preview in a new browser tab
- `toggleCodeEditor()`: Show/hide the code editor pane
- `toggleConsole()`: Show/hide the console pane
- `resizePreviewDevice(width, height)`: Set custom preview dimensions
- `getCode()`: Return the current editor document as a string
- `setCode(code)`: Replace the editor document and refresh the preview
- `destroy()`: Clean up the instance, preview resources, and global event listeners

Each instance filters console messages by its own preview iframe. This prevents
logs from one editor appearing in another editor's console when multiple SWO
instances share a page.

## Interface Overview

- **Code Editor (Left Pane):** A powerful editor for writing HTML, CSS (inline `<style>` tags), and JavaScript (inline `<script>` tags).
  - **Format Button:** Formats the HTML code in the editor using js-beautify.
  - **Features:** Syntax highlighting, auto-completion, error detection, and VS Code-like editing experience.
- **Vertical Resize Handle:** Drag to adjust the width ratio between editor and preview/console panes.
- **Right Pane:**
  - **Preview Pane (Top):** Displays the live rendering of your code in a sandboxed iframe.
    - **Auto-refresh:** Updates automatically when code changes (300ms debounce).
    - **Device simulation:** Responsive viewport switching for desktop, tablet, and mobile.
  - **Horizontal Resize Handle:** Visible when console is open. Drag to adjust height ratio between preview and console.
  - **Console (Bottom):**
    - Captures and displays `console.log`, `console.warn`, `console.error`, `console.info`, and `console.debug` messages.
    - Shows unhandled JavaScript errors and promise rejections.
    - **Clear Button:** Clears the console output.
    - **Visual indicators:** Different icons and colors for each message type.
- **Control Bar (Bottom):**
  - **Device Toggles:**
    - **Desktop (Monitor icon):** 100% width preview
    - **Tablet (Tablet icon):** 1070px max width preview
    - **Mobile (Phone icon):** 390px × 844px preview (iPhone dimensions)
  - **Refresh Preview (Sync icon):** Manually re-renders the preview iframe.
  - **Toggle Code Editor (Code icon):** Show/hide the entire code editor pane.
  - **Toggle Console (Terminal icon):** Show/hide the console pane.
  - **Open in New Tab (Bolt icon):** Opens the current preview in a new browser tab with popup blocking detection.

## Console Bridge

SWO includes an intelligent console bridge that automatically captures all console output from your preview code:

- **Automatic Integration:** The console bridge is automatically injected into your preview iframe
- **Complete Coverage:** Captures `console.log`, `console.error`, `console.warn`, `console.info`, `console.debug`, and `console.clear`
- **Error Handling:** Automatically catches unhandled JavaScript errors and promise rejections
- **Object Serialization:** Intelligently handles complex objects, circular references, DOM elements, and functions
- **Visual Feedback:** Each message type has distinct styling and icons for easy identification
- **Security:** Uses secure postMessage communication between iframe and parent window
- **Resource Limits:** Arguments per message, serialized string length, retained rows, and message rate are all capped so runaway preview code cannot exhaust the host page. Messages beyond the rate limit are dropped and reported. The console clears by default whenever the preview re-runs (set `preserveConsole: true` to change this).

## Preview Isolation

Both preview routes execute user code in a sandboxed frame **without** `allow-same-origin`, so preview scripts run with an opaque origin: they cannot access the host page's DOM, cookies, or `localStorage`.

- **Inline preview:** a sandboxed iframe created by SWO.
- **Open in New Tab:** a trusted wrapper document opened in a new tab (with the opener relationship severed); the user's code runs inside a sandboxed iframe within that wrapper.

Consequences to be aware of:

- Preview code runs on an opaque origin, so `localStorage`, cookies, and same-origin fetches from within the preview are unavailable or restricted.
- Relative assets resolve against the host page's base URI by default (configurable via `assetBaseURL`).
- SWO relies on postMessage for console forwarding; ensure your CSP allows `postMessage` and iframe usage.

**Threat model:** user code executed in the preview is untrusted by design. The sandbox contains it, but for highly sensitive deployments, host SWO on a dedicated origin that holds no credentials or sensitive storage.

## Browser Support

SenangWebs One targets browsers with full ES2020 support (the shipped bundle uses ES2020 syntax and is not downleveled):

- **Chrome** 80+ (recommended)
- **Edge** 80+ (Chromium-based)
- **Firefox** 80+
- **Safari** 13.1+

**Note:** Internet Explorer and legacy browsers without ES2020 support are not supported. `ResizeObserver`-dependent editor features require the browsers listed above.

## Troubleshooting

### Console Not Working

If console messages aren't appearing:

1. **Check Browser Console:** Look for any security or CORS errors
2. **Iframe Restrictions:** Some browser security settings may block iframe communication
3. **Content Security Policy:** Ensure your CSP allows iframe execution and postMessage

### Performance Issues

For better performance with large code:

1. **Debouncing:** SWO automatically debounces preview updates (300ms)
2. **Multiple Instances:** Give each instance its own explicit `storageKey` if you want per-instance draft persistence
3. **Memory:** Call `destroy()` method when removing SWO instances to prevent memory leaks

### Migrating from 2.0.x

- **Storage keys:** Persistence now requires a stable `storageKey` (or `data-swo-storage-key`). Without one, drafts are not saved. 2.0.x generated a random key on every page load, so drafts could never be restored anyway.
- **Draft precedence:** A saved draft now takes precedence over `code`/`data-swo-code` on load. Pass `resetOnLoad: true` to intentionally re-seed the template.
- **Console:** The console clears when the preview re-runs by default; set `preserveConsole: true` to keep output.
- **Service worker:** The old request/response preview service worker (`sw.js`) has been removed. If your site registered it from an earlier release, unregister it explicitly (e.g. `navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister()))`); deleting the file alone does not unregister clients.
- **Browser support:** The bundle targets ES2020; see the Browser Support section.

## Contributing

Contributions, issues, and feature requests are welcome! Please feel free to:

- Fork the repository and submit a Pull Request.
- Open an issue for bugs or suggestions.

## License

MIT License

## Acknowledgments

- Inspired by various online code playgrounds like CodePen, JSFiddle, and Glitch.
- Built with amazing open-source libraries:
- **JS-Beautify** - Code formatting functionality
  - **SenangStart Icons** - Icons and UI elements
