export interface SWOElements {
    editorPane?: HTMLElement;
    codeEditorContainer?: HTMLElement;
    codePrettierBtn?: HTMLElement;
    resizeHandle?: HTMLElement;
    rightPane?: HTMLElement;
    previewPaneContainer?: HTMLElement;
    previewDevicesContainer?: HTMLElement;
    previewFrame?: HTMLIFrameElement;
    resizeHandleConsole?: HTMLElement;
    consoleContainer?: HTMLElement;
    consoleOutput?: HTMLElement;
    clearConsoleBtn?: HTMLElement;
    previewFrameCover?: HTMLElement;
    toggleCodeEditorBtn?: HTMLElement;
    toggleConsoleBtn?: HTMLElement;
    resizeDesktopBtn?: HTMLElement;
    resizeTabletBtn?: HTMLElement;
    resizeMobileBtn?: HTMLElement;
    refreshPreviewBtn?: HTMLElement;
    openNewTabBtn?: HTMLElement;
    codeEditorUIElements?: NodeListOf<Element>;
    consoleUIElements?: NodeListOf<Element>;
}

export class UIManager {
    elements: SWOElements = {};

    private targetElement: HTMLElement;
    private isResizingPanes: boolean = false;
    private isResizingConsole: boolean = false;

    private _initialMouseX: number = 0;
    private _initialEditorWidth: number = 0;

    private _initialMouseYConsole: number = 0;
    private _initialPreviewHeight: number = 0;

    constructor(targetElement: HTMLElement) {
        this.targetElement = targetElement;
    }

    createUI() {
        this.targetElement.innerHTML = `
            <div class="swo-main-wrapper">
                <section class="swo-panel-editor-preview">
                    <div class="swo-editor-pane">
                        <div class="swo-editor-wrapper">
                            <div class="swo-code-editor-container"></div>
                        </div>
                        <button type="button" class="swo-code-prettier-btn" aria-label="Format code"><ss-icon icon="sparkles" thickness="2.2"></ss-icon> Format</button>
                    </div>

                    <div class="swo-resize-handle" role="separator" aria-orientation="vertical" aria-label="Resize editor and preview panes" tabindex="0"></div>

                    <div class="swo-right-pane">
                        <div class="swo-preview-pane-container">
                            <div class="swo-preview-devices-container">
                                <iframe class="swo-preview-frame" title="Live preview" sandbox="allow-scripts allow-forms allow-modals allow-popups"></iframe>
                            </div>
                        </div>

                        <div class="swo-resize-handle-console" role="separator" aria-orientation="horizontal" aria-label="Resize preview and console panes" tabindex="0"></div>

                        <div class="swo-console-container">
                            <div class="swo-console-header">
                                <span class="swo-console-title">Console</span>
                                <button type="button" class="swo-clear-console-btn" aria-label="Clear console">Clear</button>
                            </div>
                            <div class="swo-console-output" role="log" aria-label="Preview console output" aria-live="polite"></div>
                        </div>

                        <div class="swo-preview-frame-cover-resizeable swo-hidden"></div>
                    </div>
                </section>
                <section class="swo-panel-control">
                    <div class="swo-panel-control-group-left">
                        <button type="button" class="swo-control-button swo-resize-desktop" title="Desktop View" aria-label="Desktop view" aria-pressed="false">
                            <ss-icon icon="computer-desktop" thickness="2.2"></ss-icon>
                        </button>
                        <button type="button" class="swo-control-button swo-resize-tablet" title="Tablet View" aria-label="Tablet view" aria-pressed="false">
                            <ss-icon icon="device-tablet" thickness="2.2"></ss-icon>
                        </button>
                        <button type="button" class="swo-control-button swo-resize-mobile" title="Mobile View" aria-label="Mobile view" aria-pressed="false">
                            <ss-icon icon="device-phone-mobile" thickness="2.2"></ss-icon>
                        </button>
                    </div>
                    <div class="swo-panel-control-group-center">
                        <button type="button" class="swo-control-button swo-refresh-preview" title="Refresh Preview" aria-label="Refresh preview">
                            <ss-icon icon="arrow-path" thickness="2.2"></ss-icon>
                        </button>
                    </div>
                    <div class="swo-panel-control-group-right">
                        <button type="button" class="swo-control-button swo-toggle-code-editor-btn" title="Toggle Code Editor" aria-label="Toggle code editor" aria-pressed="true">
                            <ss-icon icon="code" thickness="2.2"></ss-icon>
                        </button>
                        <button type="button" class="swo-control-button swo-toggle-console-btn" title="Toggle Console" aria-label="Toggle console" aria-pressed="false">
                            <ss-icon icon="console" thickness="2.2"></ss-icon>
                        </button>
                        <button type="button" class="swo-control-button swo-open-new-tab" title="Open in New Tab" aria-label="Open preview in new tab">
                            <ss-icon icon="bolt" thickness="2.2"></ss-icon>
                        </button>
                    </div>
                </section>
            </div>
        `;
        this.cacheElements();
        this.initResizeListeners();
    }

    cacheElements() {
        const T = this.targetElement;
        this.elements.editorPane = T.querySelector(".swo-editor-pane") as HTMLElement;
        this.elements.codeEditorContainer = T.querySelector(".swo-code-editor-container") as HTMLElement;
        this.elements.codePrettierBtn = T.querySelector(".swo-code-prettier-btn") as HTMLElement;
        this.elements.resizeHandle = T.querySelector(".swo-resize-handle") as HTMLElement;

        this.elements.rightPane = T.querySelector(".swo-right-pane") as HTMLElement;
        this.elements.previewPaneContainer = T.querySelector(".swo-preview-pane-container") as HTMLElement;
        this.elements.previewDevicesContainer = T.querySelector(".swo-preview-devices-container") as HTMLElement;
        this.elements.previewFrame = T.querySelector(".swo-preview-frame") as HTMLIFrameElement;

        this.elements.resizeHandleConsole = T.querySelector(".swo-resize-handle-console") as HTMLElement;
        this.elements.consoleContainer = T.querySelector(".swo-console-container") as HTMLElement;
        this.elements.consoleOutput = T.querySelector(".swo-console-output") as HTMLElement;
        this.elements.clearConsoleBtn = T.querySelector(".swo-clear-console-btn") as HTMLElement;
        this.elements.previewFrameCover = T.querySelector(".swo-preview-frame-cover-resizeable") as HTMLElement;

        this.elements.toggleCodeEditorBtn = T.querySelector(".swo-toggle-code-editor-btn") as HTMLElement;
        this.elements.toggleConsoleBtn = T.querySelector(".swo-toggle-console-btn") as HTMLElement;

        this.elements.resizeDesktopBtn = T.querySelector(".swo-resize-desktop") as HTMLElement;
        this.elements.resizeTabletBtn = T.querySelector(".swo-resize-tablet") as HTMLElement;
        this.elements.resizeMobileBtn = T.querySelector(".swo-resize-mobile") as HTMLElement;
        this.elements.refreshPreviewBtn = T.querySelector(".swo-refresh-preview") as HTMLElement;
        this.elements.openNewTabBtn = T.querySelector(".swo-open-new-tab") as HTMLElement;

        this.elements.codeEditorUIElements = T.querySelectorAll(".swo-editor-pane, .swo-resize-handle");
        this.elements.consoleUIElements = T.querySelectorAll(".swo-console-container, .swo-resize-handle-console");
    }

    initialLayout() {
        if (!this.elements.editorPane || !this.elements.consoleUIElements || !this.elements.previewPaneContainer || !this.elements.rightPane) return;

        this.elements.editorPane.style.width = "calc(50% - 0.25rem)";

        // Hide console initially
        this.elements.consoleUIElements.forEach((element) =>
            element.classList.add("swo-hidden")
        );
        this.updateButtonActiveState(this.elements.toggleConsoleBtn, false);
        this.elements.previewPaneContainer.style.height = `${this.elements.rightPane.offsetHeight}px`;

        this.updateButtonActiveState(this.elements.toggleCodeEditorBtn, true);
    }

    updateButtonActiveState(button: HTMLElement | undefined, isActive: boolean) {
        if (!button) return;
        if (isActive) {
          button.classList.add("swo-active");
        } else {
          button.classList.remove("swo-active");
        }
        button.setAttribute("aria-pressed", String(isActive));
    }

    toggleConsole() {
        const el = this.elements;
        if (!el.consoleContainer || !el.consoleUIElements || !el.rightPane || !el.previewPaneContainer || !el.resizeHandleConsole) return;

        const consoleIsCurrentlyVisible = !el.consoleContainer.classList.contains("swo-hidden");

        el.consoleUIElements.forEach((element) => {
            element.classList.toggle("swo-hidden", consoleIsCurrentlyVisible);
        });

        const isConsoleVisibleAfterToggle = !consoleIsCurrentlyVisible;
        this.updateButtonActiveState(el.toggleConsoleBtn, isConsoleVisibleAfterToggle);

        const rightPaneHeight = el.rightPane.offsetHeight;
        const resizeHandleConsoleHeight = el.resizeHandleConsole.offsetHeight;

        if (isConsoleVisibleAfterToggle) {
            el.previewPaneContainer.style.height = `${(rightPaneHeight - resizeHandleConsoleHeight) * 0.66}px`;
            el.consoleContainer.style.height = `${(rightPaneHeight - resizeHandleConsoleHeight) * 0.34}px`;
        } else {
            el.previewPaneContainer.style.height = `${rightPaneHeight}px`;
        }
    }

    toggleCodeEditor() {
        const el = this.elements;
        if (!el.codeEditorUIElements) return;

        let isEditorVisibleAfterToggle = false;
        el.codeEditorUIElements.forEach((element) => {
            const isCurrentlyHidden = element.classList.contains("swo-hidden");
            element.classList.toggle("swo-hidden", !isCurrentlyHidden);

            if (element === el.editorPane) {
                isEditorVisibleAfterToggle = isCurrentlyHidden; // If it was hidden, it is now visible
            }
        });
        this.updateButtonActiveState(el.toggleCodeEditorBtn, isEditorVisibleAfterToggle);
    }

    initResizeListeners() {
        if (this.elements.resizeHandle) {
            this.elements.resizeHandle.addEventListener("pointerdown", this._onPaneResizePointerDown);
            this.elements.resizeHandle.addEventListener("pointermove", this._onPaneResizePointerMove);
            this.elements.resizeHandle.addEventListener("pointerup", this._onPaneResizePointerUp);
            this.elements.resizeHandle.addEventListener("pointercancel", this._onPaneResizePointerCancel);
            this.elements.resizeHandle.addEventListener("keydown", this._onPaneResizeKeyDown);
            this.elements.resizeHandle.addEventListener("dblclick", this._onPaneResizeDoubleClick);
        }
        if (this.elements.resizeHandleConsole) {
            this.elements.resizeHandleConsole.addEventListener("pointerdown", this._onConsoleResizePointerDown);
            this.elements.resizeHandleConsole.addEventListener("pointermove", this._onConsoleResizePointerMove);
            this.elements.resizeHandleConsole.addEventListener("pointerup", this._onConsoleResizePointerUp);
            this.elements.resizeHandleConsole.addEventListener("pointercancel", this._onConsoleResizePointerCancel);
            this.elements.resizeHandleConsole.addEventListener("keydown", this._onConsoleResizeKeyDown);
        }
    }

    // --- Pane Resizing Logic (Pointer Events: mouse, touch, and pen; capture
    // retargets move/up/cancel to the handle, so no document-level listeners
    // are needed and cancellation is handled explicitly) ---
    private _onPaneResizePointerDown = (e: PointerEvent) => {
        if (!this.elements.editorPane || !this.elements.previewFrameCover) return;
        if (e.button !== 0) return;

        e.preventDefault();
        this.isResizingPanes = true;
        this._initialMouseX = e.clientX;
        this._initialEditorWidth = this.elements.editorPane.offsetWidth;
        this.elements.previewFrameCover.classList.remove("swo-hidden");
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";
        try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch (err) { /* capture unavailable */ }
    };

    private _onPaneResizePointerMove = (e: PointerEvent) => {
        if (!this.isResizingPanes) return;
        this._applyPaneWidth(this._initialEditorWidth + (e.clientX - this._initialMouseX));
    };

    private _onPaneResizePointerUp = () => {
        this._endPaneResize();
    };

    private _onPaneResizePointerCancel = () => {
        this._endPaneResize();
    };

    private _endPaneResize() {
        if (!this.isResizingPanes) return;
        this.isResizingPanes = false;
        if (this.elements.previewFrameCover) this.elements.previewFrameCover.classList.add("swo-hidden");
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
    }

    private _applyPaneWidth(newEditorWidth: number) {
        if (!this.elements.editorPane || !this.elements.resizeHandle || !this.elements.editorPane.parentElement) return;
        const totalWidth = this.elements.editorPane.parentElement.offsetWidth;
        const handleWidth = this.elements.resizeHandle.offsetWidth;
        const minPixelWidth = Math.max(100, totalWidth * 0.15);

        newEditorWidth = Math.max(minPixelWidth, Math.min(newEditorWidth, totalWidth - minPixelWidth - handleWidth));
        this.elements.editorPane.style.width = `${newEditorWidth}px`;
    }

    private _onPaneResizeKeyDown = (e: KeyboardEvent) => {
        if (!this.elements.editorPane) return;
        const step = e.shiftKey ? 64 : 16;
        let handled = true;
        switch (e.key) {
            case "ArrowLeft":
                this._applyPaneWidth(this.elements.editorPane.offsetWidth - step);
                break;
            case "ArrowRight":
                this._applyPaneWidth(this.elements.editorPane.offsetWidth + step);
                break;
            default:
                handled = false;
        }
        if (handled) e.preventDefault();
    };

    private _onPaneResizeDoubleClick = () => {
        if (!this.elements.editorPane) return;
        this.elements.editorPane.style.width = "calc(50% - 0.25rem)";
    };

    // --- Console Resizing Logic ---
    private _onConsoleResizePointerDown = (e: PointerEvent) => {
        if (!this.elements.previewPaneContainer || !this.elements.previewFrameCover) return;
        if (e.button !== 0) return;

        e.preventDefault();
        this.isResizingConsole = true;
        this._initialMouseYConsole = e.clientY;
        this._initialPreviewHeight = this.elements.previewPaneContainer.offsetHeight;
        this.elements.previewFrameCover.classList.remove("swo-hidden");
        document.body.style.cursor = "row-resize";
        document.body.style.userSelect = "none";
        try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch (err) { /* capture unavailable */ }
    };

    private _onConsoleResizePointerMove = (e: PointerEvent) => {
        if (!this.isResizingConsole) return;
        this._applyPreviewHeight(this._initialPreviewHeight + (e.clientY - this._initialMouseYConsole));
    };

    private _onConsoleResizePointerUp = () => {
        this._endConsoleResize();
    };

    private _onConsoleResizePointerCancel = () => {
        this._endConsoleResize();
    };

    private _endConsoleResize() {
        if (!this.isResizingConsole) return;
        this.isResizingConsole = false;
        if (this.elements.previewFrameCover) this.elements.previewFrameCover.classList.add("swo-hidden");
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
    }

    private _applyPreviewHeight(newPreviewHeight: number) {
        if (!this.elements.rightPane || !this.elements.resizeHandleConsole || !this.elements.previewPaneContainer || !this.elements.consoleContainer) return;
        const totalHeight = this.elements.rightPane.offsetHeight;
        const handleHeight = this.elements.resizeHandleConsole.offsetHeight;
        const minPaneHeight = Math.max(50, totalHeight * 0.1);

        newPreviewHeight = Math.max(minPaneHeight, Math.min(newPreviewHeight, totalHeight - minPaneHeight - handleHeight));
        const newConsoleHeight = totalHeight - newPreviewHeight - handleHeight;

        this.elements.previewPaneContainer.style.height = `${newPreviewHeight}px`;
        this.elements.consoleContainer.style.height = `${newConsoleHeight}px`;
    }

    private _onConsoleResizeKeyDown = (e: KeyboardEvent) => {
        if (!this.elements.previewPaneContainer) return;
        const step = e.shiftKey ? 64 : 16;
        let handled = true;
        switch (e.key) {
            case "ArrowUp":
                this._applyPreviewHeight(this.elements.previewPaneContainer.offsetHeight - step);
                break;
            case "ArrowDown":
                this._applyPreviewHeight(this.elements.previewPaneContainer.offsetHeight + step);
                break;
            default:
                handled = false;
        }
        if (handled) e.preventDefault();
    };

    // Teardown (F11): cancel any active drag and restore host interaction
    // state immediately, even if the editor is destroyed mid-resize.
    destroy() {
        this._endPaneResize();
        this._endConsoleResize();
        // Element-level listeners are discarded with the UI DOM; the resize
        // implementation no longer attaches document-level listeners.
    }
}
