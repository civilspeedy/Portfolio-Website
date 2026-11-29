import careerHisory from './assets/json/career_history.json';
import educationHistory from './assets/json/education_history.json';
import type { pageMap } from './signals';

export type Job = (typeof careerHisory.career_history)[0];
export type Education = (typeof educationHistory.education_history)[0];

export type Page = keyof typeof pageMap;
