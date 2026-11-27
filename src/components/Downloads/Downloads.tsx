import React, { useEffect, useState } from 'react';
import DocumentList from './DocumentList';
import type { DocumentEntry, Language } from './types';
import './Downloads.css';

interface Props {
    lang: Language;
}

export default function Downloads({ lang }: Props) {
    const [documents, setDocuments] = useState<DocumentEntry[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        fetch(import.meta.env.BASE_URL + 'documents.json', {
            cache: 'no-cache',
            signal: controller.signal
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Document index unavailable');
                }
                return response.json();
            })
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('Invalid document index');
                }
                setDocuments(data);
                setLoading(false);
            })
            .catch(error => {
                if (error.name !== 'AbortError') {
                    setError(true);
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    const filtered = documents.filter(document =>
        `${document.name} ${document.category} ${document.extension}`
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    );

    const de = lang === 'de';

    return (
        <section id="documents" className="downloads">
            <p className="eyebrow">
                04 / DOCUMENTS & DOWNLOADS
            </p>

            <h2>
                {de ? 'Dokumente & Downloads' : 'Documents & Downloads'}
            </h2>

            <p className="downloads-description">
                {de
                    ? 'Lebensläufe, Zeugnisse, Zertifikate und Projektreferenzen.'
                    : 'Curriculum vitae, qualifications, certificates and project references.'}
            </p>

            <div className="document-toolbar">
                <input
                    type="search"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    aria-label={de ? 'Dokumente suchen' : 'Search documents'}
                    placeholder={de ? 'Dokumente suchen ...' : 'Search documents ...'}
                />

                <span>
                    {filtered.length} {de ? 'Dokumente' : 'documents'}
                </span>
            </div>

            {loading ? (
                <p>{de ? 'Dokumente werden geladen ...' : 'Loading documents ...'}</p>
            ) : error ? (
                <p role="alert">
                    {de
                        ? 'Dokumente konnten nicht geladen werden.'
                        : 'Documents could not be loaded.'}
                </p>
            ) : filtered.length === 0 ? (
                <div className="documents-empty">
                    {de
                        ? 'Keine Dokumente gefunden.'
                        : 'No documents found.'}
                </div>
            ) : (
                <DocumentList documents={filtered} lang={lang} />
            )}
        </section>
    );
}