import { FC, JSX, useState } from 'react';
import { ArrowDownJSX } from '../../assets/svg/common';
import './Dropdown.scss';

interface IProps {
	title: string;
	content: JSX.Element;
	number: number | JSX.Element;
	defaultValue?: boolean;
	showArrow?: boolean;
	warningText?: string | JSX.Element;
	warning?: boolean;
}

const Dropdown: FC<IProps> = ({
	title,
	content,
	number,
	defaultValue,
	showArrow = false,
	warningText,
	warning = false
}) => {
	const [isOpen, setIsOpen] = useState(
		defaultValue === undefined ? true : defaultValue
	);

	const toggleDropdown = () => {
		setIsOpen(!isOpen);
	};

	return (
		<div className={`dropdown ${isOpen ? 'opened' : ''}`}>
			<div className={`dropdown-header ${isOpen ? 'opened' : 'closed'}`}>
				{number}
				<div className='dropdown-title'>
					<h2 onClick={toggleDropdown}>{title}</h2>
					{warning && (
						<p className={'dropdown-warning'}>Можно заполнить позже</p>
					)}
				</div>

				{showArrow && (
					<div
						className={`dropdown-arrow ${isOpen ? 'open' : 'closed'}`}
						onClick={toggleDropdown}
					>
						<ArrowDownJSX />
					</div>
				)}
			</div>

			<div className={`dropdown-content ${isOpen ? 'open' : ''}`}>
				{warningText && <div className='dropdown-warning'>{warningText}</div>}
				{content}
			</div>
		</div>
	);
};

export default Dropdown;
