export interface PreviewDocumentOptions {
    baseUrl?: string | null;
    instrumentScript?: string | null;
}

const DOCTYPE_RE = /^\s*<!doctype\s+html\s*>/i;
const HEAD_OPEN_RE = /<head(\s[^>]*)?>/i;
const HTML_OPEN_RE = /<html(\s[^>]*)?>/i;
const BASE_TAG_RE = /<base\s/i;

function escapeAttribute(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;");
}

function injectIntoHead(doc: string, headContent: string): string {
    const headMatch = HEAD_OPEN_RE.exec(doc);
    if (headMatch && headMatch.index !== undefined) {
        const insertAt = headMatch.index + headMatch[0].length;
        return doc.slice(0, insertAt) + "\n" + headContent + doc.slice(insertAt);
    }

    const htmlMatch = HTML_OPEN_RE.exec(doc);
    if (htmlMatch && htmlMatch.index !== undefined) {
        const insertAt = htmlMatch.index + htmlMatch[0].length;
        return (
            doc.slice(0, insertAt) +
            `\n<head>\n${headContent}\n</head>` +
            doc.slice(insertAt)
        );
    }

    return `<head>\n${headContent}\n</head>\n` + doc;
}

export function buildPreviewDocument(
    userCode: string,
    options: PreviewDocumentOptions = {}
): string {
    const code = typeof userCode === "string" ? userCode : "";
    const trimmed = code.trim();

    const parts: string[] = [];
    if (options.baseUrl && !BASE_TAG_RE.test(code)) {
        parts.push(`<base href="${escapeAttribute(options.baseUrl)}">`);
    }
    if (options.instrumentScript) {
        parts.push(options.instrumentScript);
    }
    const headContent = parts.join("\n");

    const isFullDocument = DOCTYPE_RE.test(trimmed) || HTML_OPEN_RE.test(trimmed);
    if (!isFullDocument) {
        return [
            "<!DOCTYPE html>",
            "<html>",
            "<head>",
            '<meta charset="utf-8">',
            headContent,
            "</head>",
            "<body>",
            code,
            "</body>",
            "</html>",
        ].join("\n");
    }

    if (!headContent) {
        return code;
    }
    return injectIntoHead(code, headContent);
}
