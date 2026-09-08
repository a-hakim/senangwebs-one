export interface PreviewManagerOptions {
    getConsoleScript: () => string;
    assetBaseURL?: string | null;
}
export declare class PreviewManager {
    private previewFrame;
    private previewDevicesContainer;
    private _currentPreviewUrl;
    private _destroyed;
    private options;
    constructor(options: PreviewManagerOptions);
    setElements(frame: HTMLIFrameElement, devicesContainer: HTMLElement): void;
    private resolveAssetBase;
    update(userCode: string): void;
    openNewTab(userCode: string): void;
    resizeDevice(width: string, height: string): void;
    destroy(): void;
}
