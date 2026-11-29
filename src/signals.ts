import { Signal, signal } from '@preact/signals';
import type { JSX } from 'preact/jsx-runtime';
import Home from './Pages/Home';
import CareerHistory from './Pages/CareerHistory';

/**
 * Signal for representing theme state. `false` is dark, `true` is light.
 */
export const theme: Signal<boolean> = signal(false);

type Theme = 'light' | 'dark';

const THEME_KEY = 'theme';
const THEME_ATTR = 'data-theme';

const themeFromBool = (): Theme => {
    return theme.value ? 'light' : 'dark';
};

export const toggleTheme = (): void => {
    theme.value = !theme.value;
    const value: Theme = themeFromBool();
    localStorage.setItem(THEME_KEY, value);
    updateCSS();
};

export const getTheme = (): void => {
    const value = localStorage.getItem(THEME_KEY);
    theme.value = value === 'light';
    updateCSS();
};

const updateCSS = (): void => {
    document.documentElement.setAttribute(THEME_ATTR, themeFromBool());
};

export type PageName = 'Home' | 'Career History';

/** Page components, rendered by App based on `currentPage`. */
export const pageMap: Record<PageName, () => JSX.Element> = {
    Home,
    'Career History': CareerHistory,
};

export const currentPage: Signal<PageName> = signal('Home');

export const setPage = (pageName: PageName): void => {
    currentPage.value = pageName;
};
