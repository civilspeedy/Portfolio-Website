import type { JSX } from 'preact/jsx-runtime';
import type { Education } from '../types';
import FeatherIcon from 'feather-icons-react';
import './TimelineNode.css';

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
        <div className="liquid-glass liquid-glass-interactive timeline-node">
            <div className="timeline-node-header">
                <div className="liquid-glass-icon timeline-node-icon">
                    <FeatherIcon icon="book-open" />
                </div>
                <div>
                    <h1 class="liquid-glass-text timeline-node-title">
                        {sub_name} - {name}
                    </h1>
                    <h2 class="timeline-node-date">{dateRange}</h2>
                </div>
            </div>
            <div className="timeline-node-section">
                <div className="timeline-node-row-wrap">
                    {overall && (
                        <p class="glass-shimmer liquid-glass-subtle timeline-node-badge">
                            {overall}
                        </p>
                    )}
                    {standout && (
                        <p class="glass-shimmer liquid-glass-subtle timeline-node-badge">
                            {standout}
                        </p>
                    )}
                </div>
                <div className="timeline-node-row timeline-node-row-units">
                    {units.map((unit, index) => (
                        <p
                            class="liquid-glass-subtle timeline-node-badge timeline-node-badge-muted"
                            key={index}
                        >
                            {unit}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
