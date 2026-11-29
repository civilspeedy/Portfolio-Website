import type { JSX } from 'preact/jsx-runtime';
import type { Job } from '../types';
import '../index.css';

export default function CareerNode({
    title,
    description,
    date,
    url,
    logo_url,
    key_skills,
    company,
}: Job): JSX.Element {
    const dateRange = `${date.start} to ${date.end}`;
    return (
        <div
            className="liquid-glass liquid-glass-interactive"
            style={{
                display: 'flex',
                padding: 15,
                width: '100%',
                boxSizing: 'border-box',
                flexDirection: 'column',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                <img
                    className="liquid-glass-icon"
                    src={logo_url}
                    style={{
                        width: 48,
                        height: 48,
                        objectFit: 'contain',
                        borderRadius: 12,
                    }}
                />
                <div>
                    <h1
                        class="liquid-glass-text"
                        style={{
                            textAlign: 'left',
                            margin: 0,
                            fontSize: '1.25rem',
                        }}
                    >
                        {title} -{' '}
                        <a
                            href={url}
                            target="_blank"
                            style={{
                                color: 'var(--apple-blue)',
                                textDecoration: 'none',
                            }}
                        >
                            {company}
                        </a>
                    </h1>
                    <h2
                        style={{
                            color: 'var(--text-secondary)',
                            fontSize: '0.9rem',
                            margin: '4px 0 0 0',
                            fontWeight: 500,
                        }}
                    >
                        {dateRange}
                    </h2>
                </div>
            </div>
            <div style={{ marginTop: 12 }}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        overflowX: 'auto',
                        paddingBottom: 4,
                    }}
                >
                    {key_skills.map((skill, index) => (
                        <p
                            class="glass-shimmer liquid-glass-subtle"
                            key={index}
                            style={{
                                borderRadius: 16,
                                padding: '4px 10px',
                                fontSize: '0.85rem',
                                margin: 0,
                                whiteSpace: 'nowrap',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {skill}
                        </p>
                    ))}
                </div>
                {description && (
                    <p
                        style={{
                            textWrap: 'pretty',
                            color: 'var(--text-secondary)',
                            marginTop: 12,
                            lineHeight: 1.5,
                        }}
                    >
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
