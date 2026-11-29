import type { JSX } from 'preact/jsx-runtime';
import type { Job } from '../types';
import './TimelineNode.css';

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
        <div className="liquid-glass liquid-glass-interactive timeline-node">
            <div className="timeline-node-header">
                <img
                    className="liquid-glass-icon timeline-node-logo"
                    src={logo_url}
                />
                <div>
                    <h1 class="liquid-glass-text timeline-node-title">
                        {title} -{' '}
                        <a href={url} target="_blank">
                            {company}
                        </a>
                    </h1>
                    <h2 class="timeline-node-date">{dateRange}</h2>
                </div>
            </div>
            <div className="timeline-node-section">
                <div className="timeline-node-row">
                    {key_skills.map((skill, index) => (
                        <p
                            class="glass-shimmer liquid-glass-subtle timeline-node-badge"
                            key={index}
                        >
                            {skill}
                        </p>
                    ))}
                </div>
                {description && (
                    <p className="timeline-node-description">{description}</p>
                )}
            </div>
        </div>
    );
}
