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
`https://unpkg.com/senangwebs-one@2.1.0/dist/swo.min.js`) instead of `@latest`.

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
- `data-swo-layout`: `horizontal` (default) or `vertical` (editor above preview).
- `data-swo-layout-direction`: `normal` (default) or `reverse` (editor after preview).
- `data-swo-headless`: `true` or an empty attribute omits built-in controls; `false` keeps them.
- `data-swo-primary-color`: Custom brand accent, for example `#6366f1`.

## Configuration Options

| Option | Type | Default | Description |
|---|---|---|---|
| `code` | `string \| null` | *Default Template* | Initial code when no saved draft exists. An empty string is preserved. |
| `storageKey` | `string \| null` | `null` (persistence off) | Stable key used to save/restore drafts from `localStorage`. A saved draft takes precedence over `code` on load. |
| `resetOnLoad` | `boolean` | `false` | Ignore any saved draft and start from `code` (or the template). |
| `preserveConsole` | `boolean` | `false` | Keep console output across preview refreshes. |
| `assetBaseURL` | `string` | Host page base URI | Base URL used to resolve relative assets in previews. |
| `layout` | `"horizontal" \| "vertical"` | `"horizontal"` | Side-by-side panes or editor stacked above preview, with an orientation-aware resize divider. |
| `layoutDirection` | `"normal" \| "reverse"` | `"normal"` | Reverse the pane order: editor on the right horizontally or below preview/console vertically. Preview/console order stays unchanged. |
| `headless` | `boolean` | `false` | Omit the toolbar, Format button, and console header/clear button while keeping editor, preview, dividers, and public API. |
| `primaryColor` | `string` | Existing CSS value (`#00ff99` by default) | Set `--swo-primary-color` on the generated UI wrapper. Invalid values are ignored. |

### Custom Brand Accent

```javascript
new SWO('#my-editor', { primaryColor: '#6366f1' });
```

```html
<div data-swo data-swo-primary-color="#6366f1" style="height: 600px;"></div>
```

Use a browser-supported CSS color, including hex, RGB, HSL, or `var(--brand-accent)`.
JavaScript options override data attributes. Omitting the option preserves existing CSS theming.
The override is scoped to the generated UI, leaves host inline styles untouched, and is removed
on destruction/reinitialization. It accents existing controls and focus indicators, not preview content
or CodeMirror syntax colors. Choose sufficient contrast against the dark UI.

### Vertical, Chrome-Free Embedding

```javascript
const editor = new SWO('#my-editor', { layout: 'vertical', layoutDirection: 'reverse', headless: true });
// Use your own controls with the existing API.
editor.toggleConsole();
```

```html
<div data-swo data-swo-layout="vertical" data-swo-layout-direction="reverse" data-swo-headless style="height: 600px;"></div>
```

JavaScript options take precedence over data attributes, including `headless: false`.
Headless means chrome-free, not DOM-free or server-side: the editor and preview remain visible,
and the console starts hidden as usual. Keep a definite height on the container.
In vertical layout, use Up/Down on the focused divider to resize; Shift increases the step.
Double-click the divider to restore an even split.
With `layoutDirection: 'reverse'`, dragging and arrow keys still move the divider in the indicated visual direction.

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

Sandboxing does not impose CPU or network quotas; an infinite loop can still freeze the browser.
Strict CSP deployments must allow `blob:` preview frames and the preview's scripts/styles.
Preview generation uses syntax-aware insertion, preserving source and doctypes while ignoring
head/base lookalikes in comments, scripts, and templates. Relative `<base href>` values resolve
against `assetBaseURL` (or the host page base URI).
