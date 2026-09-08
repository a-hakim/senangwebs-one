# API Reference

## Class: `SWO`

The main class for the SenangWebs One editor.

Only one live instance is allowed per target element. Constructing a new
instance on the same element destroys the previous one first.

### Constructor

```typescript
new SWO(targetOrOptions: string | HTMLElement | SWOOptions, optionsIfTarget?: SWOOptions)
```

**Parameters:**

1.  `targetOrOptions`:
    *   **Type**: `string` (CSS Selector) | `HTMLElement` | `SWOOptions`
    *   **Description**: The DOM element to transform into an editor, or its CSS selector. If an object is passed, it is treated as `options` and the default selector `[data-swo]` is used.
2.  `optionsIfTarget` (Optional):
    *   **Type**: `SWOOptions`
    *   **Description**: Configuration object if the first argument was a target.

**Example:**

```javascript
// Target by ID
const editor = new SWO('#my-editor');

// Target by Element with Options
const el = document.getElementById('my-editor');
new SWO(el, { code: '...' });
```

### Methods

#### `updatePreview(code?: string | null)`

Refreshes the preview iframe. Without an argument, the current editor content is used. An explicit empty string renders an empty preview.

#### `formatCode()`

Formats the HTML code in the editor using js-beautify.

#### `openPreviewInNewTab()`

Opens the current preview in a new browser tab. The user code runs inside a sandboxed iframe within a trusted wrapper document.

#### `toggleCodeEditor()`

Shows/hides the code editor pane.

#### `toggleConsole()`

Shows/hides the console pane.

#### `resizePreviewDevice(width: string, height: string)`

Sets custom preview dimensions.

#### `getCode(): string`

Returns the current editor document as a string.

#### `setCode(code: string)`

Replaces the editor document, persists it (when a storage key is configured), and refreshes the preview.

#### `isDestroyed(): boolean`

Returns whether this instance has been destroyed.

#### `destroy()`

Destroys the editor instance: removes the CodeMirror editor and UI from the DOM, revokes preview blob URLs, cancels pending preview updates and active drag operations, removes global event listeners, and unregisters the instance from its target element.

```javascript
editor.destroy();
```

---

## Interfaces

### `SWOOptions`

Configuration object for the editor.

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `code` | `string \| null` | `null` | Initial content when no saved draft exists. Falls back to `data-swo-code`, then the demo template. An explicit empty string is preserved. |
| `storageKey` | `string \| null` | `null` (persistence off) | Stable key used to persist drafts in `localStorage`. When a saved draft exists, it takes precedence over `code` on load. |
| `resetOnLoad` | `boolean` | `false` | Ignore any saved draft and start from `code` (or the template). |
| `preserveConsole` | `boolean` | `false` | Keep console output across preview refreshes. |
| `assetBaseURL` | `string` | Host page base URI | Base URL used to resolve relative assets in previews. |

---

## HTML Attributes (Auto-Init)

You can initialize the editor automatically by adding attributes to your HTML elements.

| Attribute | Description |
| :--- | :--- |
| `data-swo` | Marker attribute to trigger auto-initialization. |
| `data-swo-code` | Sets the initial code content. |
| `data-swo-storage-key` | Sets the `storageKey` option. |

**Example:**

```html
<div 
  data-swo 
  data-swo-code="<h1>Hi!</h1>" 
  data-swo-storage-key="my-app-editor">
</div>
```

---

## Console Message Handling

The host accepts only messages that arrive from its own preview iframe's
`contentWindow` and match a namespaced envelope:

- `type` must be `"iframe-console"` or `"iframe-ready"`.
- For console messages, `method` must be one of `log`, `error`, `warn`, `info`, `debug`, `clear`.
- `args` (if present) must be an array of strings.

Anything else — including malformed, unrelated, or hostile payloads — is
dropped without throwing. Console traffic is additionally bounded: arguments
per message, serialized string length, retained rows, and message rate are all
capped.
