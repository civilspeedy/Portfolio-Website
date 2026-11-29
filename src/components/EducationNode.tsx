import type { JSX } from 'preact/jsx-runtime';
import type { Education } from '../types';
import FeatherIcon from 'feather-icons-react';

export default function EducationNode({
    name,
    sub_name,
    date,
    overall,
    standout,
    units,
}: Education): JSX.Element {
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
                <div
                    className="liquid-glass-icon"
                    style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                    }}
                >
                    <FeatherIcon icon="book-open" />
                </div>
                <div>
                    <h1
                        class="liquid-glass-text"
                        style={{
                            textAlign: 'left',
                            margin: 0,
                            fontSize: '1.25rem',
                        }}
                    >
                        {sub_name} - {name}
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
                        flexWrap: 'wrap',
                        paddingBottom: 4,
                    }}
                >
                    {overall && (
                        <p
                            class="glass-shimmer liquid-glass-subtle"
                            style={{
                                borderRadius: 16,
                                padding: '4px 10px',
                                fontSize: '0.85rem',
                                margin: 0,
                                whiteSpace: 'nowrap',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {overall}
                        </p>
                    )}
                    {standout && (
                        <p
                            class="glass-shimmer liquid-glass-subtle"
                            style={{
                                borderRadius: 16,
                                padding: '4px 10px',
                                fontSize: '0.85rem',
                                margin: 0,
                                whiteSpace: 'nowrap',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {standout}
                        </p>
                    )}
                </div>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        overflowX: 'auto',
                        paddingBottom: 4,
                        marginTop: 8,
                    }}
                >
                    {units.map((unit, index) => (
                        <p
                            class="liquid-glass-subtle"
                            key={index}
                            style={{
                                borderRadius: 16,
                                padding: '4px 10px',
                                fontSize: '0.85rem',
                                margin: 0,
                                whiteSpace: 'nowrap',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            {unit}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
