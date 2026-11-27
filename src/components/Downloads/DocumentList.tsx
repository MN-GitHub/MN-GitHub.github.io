import React from 'react';
import DocumentItem from './DocumentItem';
import type { DocumentEntry, Language } from './types';

interface Props {
    documents: DocumentEntry[];
    lang: Language;
}

const translations: Record<string, string> = {
    Lebenslauf: 'Curriculum Vitae',
    Diplomzeugnisse: 'Academic Qualifications',
    Arbeitszeugnisse: 'Employment References',
    Zertifikate: 'Certifications',
    Projektreferenzen: 'Project References',
    Sonstiges: 'Other Documents'
};

export default function DocumentList({ documents, lang }: Props) {
    const groups = new Map<string, DocumentEntry[]>();

    for (const document of documents) {
        const entries = groups.get(document.category) ?? [];
        entries.push(document);
        groups.set(document.category, entries);
    }

    return (
        <div className="document-groups">
            {Array.from(groups.entries()).map(([category, entries]) => {
                const title = lang === 'en'
                    ? category.split(' / ')
                        .map(part => translations[part] ?? part)
                        .join(' / ')
                    : category;

                return (
                    <details
                        className="document-group"
                        key={category}
                        open
                    >
                        <summary>
                            <strong>{title}</strong>
                            <span>{entries.length}</span>
                        </summary>

                        <div className="document-group-content">
                            {entries.map(document => (
                                <DocumentItem
                                    key={document.id}
                                    document={document}
                                    lang={lang}
                                />
                            ))}
                        </div>
                    </details>
                );
            })}
        </div>
    );
}