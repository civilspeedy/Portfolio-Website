import type { JSX } from 'preact/jsx-runtime';
import './button.css';
import FeatherIcon from 'feather-icons-react';
import type { CSSProperties } from 'preact';

type props = {
    readonly name: string;
    readonly icon: 'moon' | 'sun' | 'home' | 'github';
    onPress: () => void;
    readonly styleOveride?: CSSProperties;
};

export default function IconButton({
    name,
    icon,
    onPress,
    styleOveride,
}: props): JSX.Element {
    return (
        <a
            class="glass-button"
            onClick={onPress}
            style={styleOveride}
            title={name}
        >
            <FeatherIcon icon={icon} />
        </a>
    );
}
