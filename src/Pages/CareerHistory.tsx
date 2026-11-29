import type { JSX } from 'preact/jsx-runtime';
import historyJson from '../assets/json/career_history.json';
import CareerNode from '../components/CareerNode';
import type { Job } from '../types';
import './CareerHistory.css';

export default function CareerHistory(): JSX.Element {
    const sortedHistory = [...historyJson.career_history].sort(
        (a: Job, b: Job) =>
            new Date(a.date.start).getTime() - new Date(b.date.start).getTime(),
    );

    return (
        <div className="timeline-container">
            <div className="timeline-vertical-line" />
            <div className="timeline-list">
                {sortedHistory.map((j: Job, index: number): JSX.Element => {
                    return (
                        <div
                            key={index}
                            className={`timeline-item ${index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'}`}
                        >
                            <div className="timeline-content-wrapper">
                                <CareerNode
                                    title={j.title}
                                    company={j.company}
                                    url={j.url}
                                    logo_url={j.logo_url}
                                    date={j.date}
                                    key_skills={j.key_skills.sort()}
                                    description={j.description}
                                />
                            </div>
                            <div className="timeline-marker">
                                <div className="timeline-dot" />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
