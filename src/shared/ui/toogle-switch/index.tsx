import { FC } from 'react';
import './style.scss';

interface ToggleSwitchProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}

export const ToggleSwitch: FC<ToggleSwitchProps> = ({ label, checked, onChange }) => {
    return (
        <div className="toggle-switch">
            <span className="toggle-switch__label">{label}</span>
            <label className="toggle-switch__container">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                        onChange(e.target.checked)
                    }}
                    className="toggle-switch__input"
                />
                <span className="toggle-switch__slider"></span>
            </label>
        </div>
    );
};