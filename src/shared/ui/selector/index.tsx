import { FC, useState } from 'react';
import './style.scss';
import { useOutsideClick } from 'shared/hooks';

interface SelectorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

export const Selector: FC<SelectorProps> = ({ label, value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { ref } = useOutsideClick(()=>{setIsOpen(false)});

  const selectedLabel = options.find(opt => opt.value === value)?.label || '';

  return (
    <div className="selector" ref={ref}>
      <div className="selector__header" onClick={() => setIsOpen(!isOpen)}>
        <span className="selector__label">{label}</span>
        <span className="selector__selected">{selectedLabel}</span>
        <span className={`selector__arrow ${isOpen ? 'selector__arrow--open' : ''}`}>▼</span>
      </div>
      {isOpen && (
        <ul className="selector__dropdown">
          {options.map((option) => (
            <li
              key={option.value}
              className={`selector__option ${value === option.value ? 'selector__option--selected' : ''}`}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};