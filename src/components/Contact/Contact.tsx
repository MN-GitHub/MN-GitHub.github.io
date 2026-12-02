import { useState } from 'react';
import './Contact.css';

type ContactProps = {
    lang: 'de' | 'en';
    description: string;
};

const EMAIL = 'madjid.nassiri@gmail.com';

const translations = {
    de: {
        title: 'Kontakt',
        email: 'E-Mail-Adresse',
        copy: 'Kopieren',
        copied: 'Kopiert!',
        error: 'Bitte kopieren Sie die Adresse manuell.',
        send: 'E-Mail schreiben',
        gmail: 'Über Gmail schreiben',
        outlook: 'Über Outlook Web schreiben',
        xing: 'Über XING kontaktieren',
        hint: 'Kein E-Mail-Programm eingerichtet? Kopieren Sie einfach die E-Mail-Adresse oder nutzen Sie einen Webmail-Dienst.'
    },
    en: {
        title: 'Contact',
        email: 'Email address',
        copy: 'Copy',
        copied: 'Copied!',
        error: 'Please copy the address manually.',
        send: 'Send email',
        gmail: 'Compose in Gmail',
        outlook: 'Compose in Outlook Web',
        xing: 'Connect on XING',
        hint: 'No email application configured? Simply copy the email address or use a webmail service.'
    }
};

export default function Contact({
    lang,
    description
}: ContactProps) {

    const t = translations[lang];

    const [status, setStatus] =
        useState<'idle' | 'success' | 'error'>('idle');

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setStatus('success');
        } catch {
            setStatus('error');
        }
    }

    return (
        <section id="contact" className="contact">

            <p className="eyebrow">05 / CONTACT</p>

            <h2>{t.title}</h2>

            <p>{description}</p>

            <div className="contact-email-box">

                <div className="contact-email-content">

                    <span className="contact-label">
                        {t.email}
                    </span>

                    <span className="contact-email-address">
                        {EMAIL}
                    </span>

                </div>

                <button
                    type="button"
                    className="contact-copy-button"
                    onClick={copyEmail}
                >
                    {status === 'success'
                        ? t.copied
                        : t.copy}
                </button>

            </div>

            <div className="contact-status" role="status">
                {status === 'error'
                    ? t.error
                    : status === 'success'
                        ? t.copied
                        : ''}
            </div>

            <div className="contact-actions">

                <a
                    className="primary"
                    href={`mailto:${EMAIL}`}
                >
                    {t.send} ↗
                </a>

                <a
                    className="secondary"
                    href={'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL)}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {t.gmail} ↗
                </a>

                <a
                    className="secondary"
                    href={'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(EMAIL)}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {t.outlook} ↗
                </a>

                <a
                    className="secondary"
                    href="https://www.xing.com/profile/Madjid_Nassiri"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {t.xing} ↗
                </a>

            </div>

            <p className="contact-hint">
                {t.hint}
            </p>

        </section>
    );
}