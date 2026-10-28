import { UIManager } from "./modules/UIManager";
import { EditorManager } from "./modules/EditorManager";
import { PreviewManager } from "./modules/PreviewManager";
import { ConsoleBridge } from "./modules/ConsoleBridge";
export interface SWOOptions {
    /** Initial code when no saved draft exists (or with resetOnLoad). An empty string is preserved. */
    code?: string | null;
    /**
     * Stable localStorage key for draft persistence. Persistence is disabled
     * when no key is supplied (or inherited from `data-swo-storage-key`).
     * Previous versions generated a random key per page load, which could
     * never restore drafts; a stable key is now required by design.
     */
    storageKey?: string | null;
    /** Ignore any saved draft and start from `code` (or the demo). Default: false. */
    resetOnLoad?: boolean;
    /** Keep console output across preview refreshes. Default: false (console clears when the preview re-runs). */
    preserveConsole?: boolean;
    /** Base URL used to resolve relative assets in previews. Defaults to the host page's document base URI. */
    assetBaseURL?: string;
    layout?: "horizontal" | "vertical";
    layoutDirection?: "normal" | "reverse";
    headless?: boolean;
    primaryColor?: string;
}
declare global {
    interface HTMLElement {
        swoInstance?: SWO;
    }
}
declare class SWO {
    targetElement: HTMLElement;
    options: SWOOptions;
    ui: UIManager;
    editor: EditorManager;
    preview: PreviewManager;
    consoleBridge: ConsoleBridge;
    private _boundWindowMessageHandler;
    private _destroyed;
    constructor(targetOrOptions?: string | HTMLElement | SWOOptions, optionsIfTarget?: SWOOptions);
    isDestroyed(): boolean;
    _initSteps(): void;
    updatePreview(code?: string | null): void;
    _initEventListeners(): void;
    formatCode(): void;
    openPreviewInNewTab(): void;
    toggleCodeEditor(): void;
    toggleConsole(): void;
    resizePreviewDevice(width: string, height: string): void;
    getCode(): string;
    setCode(code: string): void;
    destroy(): void;
}
export default SWO;
