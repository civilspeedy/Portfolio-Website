import type { JSX } from 'preact/jsx-runtime';
import './index.css';
import { currentPage, pageMap, setPage, theme, toggleTheme } from './signals';
import IconButton from './components/buttons/IconButton';

const GITHUB = 'https://github.com/civilspeedy';

const openLink = (link: string): void => {
    window.open(link, '_blank');
};

export function App(): JSX.Element {
    const PageComponent = pageMap[currentPage.value];
    return (
        <>
            <div
                style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    zIndex: 0,
                }}
            >
                <IconButton
                    name="theme"
                    icon={theme.value ? 'moon' : 'sun'}
                    onPress={toggleTheme}
                />
                <IconButton
                    name="home"
                    icon="home"
                    onPress={() => setPage('Home')}
                />
                <IconButton
                    name="github"
                    icon="github"
                    onPress={() => openLink(GITHUB)}
                />
            </div>

            <PageComponent />
        </>
    );
}
