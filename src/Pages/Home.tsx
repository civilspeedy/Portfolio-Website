import type { JSX } from 'preact/jsx-runtime';
import { setPage } from '../signals';

import content from '../assets/json/content.json';
import TextButton from '../components/buttons/TextButton';
import type { Page } from '../types';
import './Home.css';

export default function Home(): JSX.Element {
    return (
        <>
            <h1 class="liquid-glass-text" id="main-heading">
                Charlie Slorick
            </h1>

            {content.map((i) => (
                <TextButton
                    text={i.title}
                    onClick={() => setPage(i.title as Page)}
                />
            ))}
        </>
    );
}
