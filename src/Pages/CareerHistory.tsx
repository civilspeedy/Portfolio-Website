import type { JSX } from 'preact/jsx-runtime';
import careerHisory from '../assets/json/career_history.json';
import CareerNode from '../components/CareerNode';

export default function CareerHistory(): JSX.Element {
    return (
        <div className="timeline-container">
            <div className="timeline-vertical-line" />
            <div className="timeline-list">
                {careerHisory.career_history.map((j, index) => {
                    const isEven = index % 2 === 0;
                    return (
                        <div
                            key={index}
                            className={`timeline-item ${isEven ? 'timeline-item-left' : 'timeline-item-right'}`}
                        >
                            <div className="timeline-content-wrapper">
                                <CareerNode
                                    title={j.title}
                                    company={j.company}
                                    url={j.url}
                                    logo_url={j.logo_url}
                                    date={j.date}
                                    key_skills={j.key_skills}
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
