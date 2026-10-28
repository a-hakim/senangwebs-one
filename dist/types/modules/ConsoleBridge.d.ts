export interface IframeMessageData {
    type: string;
    method?: string;
    args?: any[];
    requestId?: string;
    path?: string;
}
export declare class ConsoleBridge {
    private consoleOutput;
    private _rateWindowStart;
    private _rateWindowCount;
    private _droppedCount;
    private _dropNoticeTimer;
    constructor();
    setConsoleOutputElement(element: HTMLElement): void;
    getIframeScript(): string;
    handleMessage(data: unknown): void;
    private _acquireRateSlot;
    private _appendMessageRow;
    clear(byEditor: boolean): void;
    logSpecialMessage(text: string, className: string): void;
    private _trimRows;
    destroy(): void;
}
