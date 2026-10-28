import { EditorView } from "@codemirror/view";
export interface EditorManagerOptions {
    code?: string | null;
    storageKey?: string | null;
    resetOnLoad?: boolean;
    container: HTMLElement;
    onUpdate: (code: string) => void;
}
export declare class EditorManager {
    editorView: EditorView | null;
    options: EditorManagerOptions;
    private _debounceTimeout;
    private _disposed;
    constructor(options: EditorManagerOptions);
    resolveInitialCode(): string;
    init(initialCode: string): void;
    getCode(): string;
    cancelPendingUpdate(): void;
    setCode(code: string): void;
    _saveCode(code: string): void;
    formatCode(): void;
    destroy(): void;
    _getDefaultInitialCode(): string;
}
