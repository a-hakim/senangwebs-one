export interface PreviewDocumentOptions {
    baseUrl?: string | null;
    instrumentScript?: string | null;
}
export declare function buildPreviewDocument(userCode: string, options?: PreviewDocumentOptions): string;
