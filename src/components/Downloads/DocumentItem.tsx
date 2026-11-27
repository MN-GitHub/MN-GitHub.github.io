import React from 'react';
import type { DocumentEntry, Language } from './types';

interface Props {
    document: DocumentEntry;
    lang: Language;
}

function formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DocumentItem({ document, lang }: Props) {
    const url = import.meta.env.BASE_URL + document.url;

    const previewable = [
        'PDF', 'PNG', 'JPG', 'JPEG', 'WEBP', 'TXT'
    ].includes(document.extension);

    return (
        <div className="document-item">
            <div className="document-type">
                {document.extension}
            </div>

            <div className="document-info">
                <strong>{document.name}</strong>
                <small>
                    {document.extension} · {formatSize(document.size)}
                </small>
            </div>

            <div className="document-actions">
                {previewable && (
                    <a
                        className="secondary"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {lang === 'de' ? 'Ansehen' : 'View'}
                    </a>
                )}

                <a
                    className="primary"
                    href={url}
                    download={document.name}
                >
                    Download
                </a>
            </div>
        </div>
    );
}