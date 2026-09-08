# User Guide

## Installation

You can install SenangWebs One via npm or include it directly via a script tag.

### NPM

```bash
npm install senangwebs-one
```

When importing the npm module, also include the stylesheet from the package:

```html
<link rel="stylesheet" href="node_modules/senangwebs-one/dist/swo.min.css" />
```

The browser bundle requires a DOM environment — import it only in browser or browser-bundled contexts.

### Script Tag

Include the built CSS and JavaScript files from the `dist` folder:

```html
<link rel="stylesheet" href="path/to/swo.min.css" />
<script src="path/to/swo.min.js"></script>
```

Pin an exact version when loading from a CDN (for example
`https://unpkg.com/senangwebs-one@2.0.5/dist/swo.min.js`) instead of `@latest`.

## Initialization

There are two primary ways to initialize the editor.

### 1. Manual Initialization

Use the `SWO` class constructor. The container needs an explicit height.

```html
<div id="my-editor" style="height: 600px;"></div>
```

```javascript
import SWO from 'senangwebs-one';

const editor = new SWO(document.getElementById('my-editor'), {
    code: '<div>Hello</div>',
    storageKey: 'unique-storage-key'
});
```

### 2. Auto Initialization

Add the `data-swo` attribute to your HTML element. The library automatically finds and initializes these elements when the DOM is ready.

```html
<div data-swo style="height: 600px;"></div>
```

You can pass options via data attributes:
- `data-swo-code`: Initial code content.
- `data-swo-storage-key`: Stable `localStorage` key for draft persistence. Without it, persistence is disabled.

## Configuration Options

| Option | Type | Default | Description |
|---|---|---|---|
| `code` | `string \| null` | *Default Template* | Initial code when no saved draft exists. An empty string is preserved. |
| `storageKey` | `string \| null` | `null` (persistence off) | Stable key used to save/restore drafts from `localStorage`. A saved draft takes precedence over `code` on load. |
| `resetOnLoad` | `boolean` | `false` | Ignore any saved draft and start from `code` (or the template). |
| `preserveConsole` | `boolean` | `false` | Keep console output across preview refreshes. |
| `assetBaseURL` | `string` | Host page base URI | Base URL used to resolve relative assets in previews. |

## Key Bindings

Standard CodeMirror key bindings apply.
- `Ctrl-Space`: Trigger Autocomplete
- `Ctrl-F`: Search

Formatting is available via the **Format** button (js-beautify). There is no default keyboard shortcut bound to formatting.

## Preview Isolation

Preview code runs in a sandboxed iframe without `allow-same-origin`, so it
executes with an opaque origin and cannot access the host page's DOM, cookies,
or `localStorage`. See the README's *Preview Isolation* section for the threat
model and the consequences for relative assets and storage.
