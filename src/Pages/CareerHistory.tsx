import { useState } from 'preact/hooks';
import type { JSX } from 'preact/jsx-runtime';
import historyJson from '../assets/json/career_history.json';
import educationJson from '../assets/json/education_history.json';
import CareerNode from '../components/CareerNode';
import EducationNode from '../components/EducationNode';
import TextButton from '../components/buttons/TextButton';
import type { Job, Education } from '../types';
import './CareerHistory.css';

const byStartDate = (
    a: { date: { start: string } },
    b: { date: { start: string } },
): number =>
    new Date(a.date.start).getTime() - new Date(b.date.start).getTime();

export default function CareerHistory(): JSX.Element {
    const [showEducation, setShowEducation] = useState(false);

    const sortedHistory = showEducation
        ? [...educationJson.education_history].sort(byStartDate)
        : [...historyJson.career_history].sort(byStartDate);

    return (
        <div
            className={`timeline-container${showEducation ? ' timeline-education' : ''}`}
        >
            <div className="timeline-toggle">
                <TextButton
                    text={showEducation ? 'Career History' : 'Education History'}
                    onClick={() => setShowEducation(!showEducation)}
                />
            </div>
            <div className="timeline-vertical-line" />
            <div className="timeline-list">
                {sortedHistory.map(
                    (
                        entry: Job | Education,
                        index: number,
                    ): JSX.Element => {
                        // Education nodes sit on the opposite side to career nodes
                        const left = showEducation
                            ? index % 2 !== 0
                            : index % 2 === 0;
                        return (
                            <div
                                key={index}
                                className={`timeline-item ${left ? 'timeline-item-left' : 'timeline-item-right'}`}
                            >
                                <div className="timeline-content-wrapper">
                                    {showEducation ? (
                                        <EducationNode
                                            {...(entry as Education)}
                                        />
                                    ) : (
                                        <CareerNode {...(entry as Job)} />
                                    )}
                                </div>
                                <div className="timeline-marker">
                                    <div className="timeline-dot" />
                                </div>
                            </div>
                        );
                    },
                )}
            </div>
        </div>
    );
}
