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
            class="liquid-glass"
            style={{ display: 'flex', padding: 10, maxWidth: '35%' }}
        >
            <img class="liquid-glass-icon" src={logo_url} />
            <div style={{ padding: 20 }}>
                <h1 class="liquid-glass-text" style={{ textAlign: 'left' }}>
                    {title} -{' '}
                    <a href={url} target="_blank">
                        {company}
                    </a>
                </h1>
                <h2>{dateRange}</h2>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 10,
                        overflow: 'scroll',
                    }}
                >
                    {key_skills.map((skill, index) => (
                        <p
                            class="glass-shimmer"
                            key={index}
                            style={{
                                borderRadius: 25,
                                padding: 5,
                                textAlign: 'center',
                                alignContent: 'center',
                            }}
                        >
                            {skill}
                        </p>
                    ))}
                </div>
                <p style={{ textWrap: 'pretty' }}>{description}</p>
            </div>
        </div>
    );
}
