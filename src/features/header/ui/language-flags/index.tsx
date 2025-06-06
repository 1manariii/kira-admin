import RUFlag from 'assets/flags/RU.svg';
import clsx from 'clsx';
import { useGetUser } from '../../../profile/api';
import { FC, useState } from 'react';
import { MenuJSX } from '../../../../shared/assets/svg/common';
import { useOutsideClick } from '../../../../shared/hooks';
import { useIsMobile } from '../../../../shared/hooks/useIsMobile';
import { footerLink } from '../../../../widgets/footer';
import { SmartLink } from '../../../../shared/ui/smart-link';
import './LanguagesFlags.scss';

interface IProps {
	openSettings: any;
	isOtherDomain?: boolean;
}

const LanguagesFlags: FC<IProps> = ({ openSettings, isOtherDomain }) => {
	const { userData } = useGetUser();
	const { isMobile } = useIsMobile(480);
	const [isShow, setIsShow] = useState(false);
	const { ref } = useOutsideClick(setIsShow);
	const [selectedFlagSrc, setSelectedFlagSrc] = useState(RUFlag);

	const handleLanguageOptionClick = (flagSrc: any) => {
		setSelectedFlagSrc(flagSrc);
		setIsShow(false);
	};

	return (
		<div
			className={`select-language ${isShow ? 'open' : ''}`}
			ref={ref}
			onClick={openSettings}
		>
			<div
				className={clsx('selected-result', isMobile && 'header-icon')}
				onClick={() => setIsShow(!isShow)}
			>
				<MenuJSX />
			</div>
			<div className='languages-options'>
				{footerLink.map(v => {
					if (v.authHide && userData) return null;

					// Используем SmartLink для всех ссылок - он автоматически определяет,
					// на каком поддомене должен находиться маршрут
					return (
						<SmartLink
							key={v.name}
							to={v.fullUrl ? v.to : v.to} // Если это полный URL - используем как есть, иначе просто путь
							className='language-option'
						>
							{v.icon}
							{v.name}
						</SmartLink>
					);
				})}
			</div>
		</div>
	);
};

export default LanguagesFlags;
