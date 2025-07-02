import { useSettingTableStore } from 'app/store';
import clsx from 'clsx';
import { FC, useState } from 'react';
import 'widgets/products/ProductPage.scss'

interface IProps {
	isOpen?: boolean;
	toggleTableSettings?: () => void;
	onSubmit?: () => void;
	newSettingsParam: string[];
	tableFields: {
		name: string;
		type: string;
		disabled?: boolean;
	}[];
	onSettingsChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const TableSettings: FC<IProps> = ({
	isOpen,
	onSubmit,
	toggleTableSettings,
	newSettingsParam,
	onSettingsChange,
	tableFields
}) => {
	const {
		product: { fields },
		setProductFields
	} = useSettingTableStore();
	const [fieldLocal, setFieldLocal] = useState(fields)

	const toggleChecked = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setFieldLocal(prevState => prevState.includes(value) ?
			prevState.filter(item => item !== value) :
			[...prevState, value]
		)
	}

	const onClickSaveSearch = () => {
		setProductFields(fieldLocal)
		toggleTableSettings?.()
	}

	const onCloseSettings = () => {
		toggleTableSettings?.()
		setFieldLocal(fields)
	}
	return (
		<>
			<div
				onClick={onCloseSettings}
				className={clsx('overlay', isOpen && 'open')}
			/>
			<div className={clsx('sidebar', isOpen && 'open')}>
				<nav className={`sidebar-nav`}>
					<div className='search-filter__header'>
						Настройка таблицы
						<button className='sidebar-close' onClick={onCloseSettings}>
							<svg
								width='37'
								height='37'
								viewBox='0 0 37 37'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
							>
								<path
									d='M22.875 14.125L14.125 22.875M14.125 14.125L22.8749 22.875'
									// stroke='#8A7DE7'
									stroke='white'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
								<path
									d='M36 18.5C36 26.7496 36 30.8744 33.4372 33.4372C30.8744 36 26.7496 36 18.5 36C10.2504 36 6.12563 36 3.56282 33.4372C1 30.8744 1 26.7496 1 18.5C1 10.2504 1 6.12563 3.56282 3.56282C6.12563 1 10.2504 1 18.5 1C26.7496 1 30.8744 1 33.4372 3.56282C35.1412 5.26686 35.7122 7.66147 35.9036 11.5'
									// stroke='#8A7DE7'
									stroke='white'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
							</svg>
						</button>
					</div>

					<div>
						{tableFields && tableFields.map(v => (
							<label key={v.type} className='sidebar-nav-options'>
								<input
									type='checkbox'
									name='settings'
									value={v.type}
									disabled={v.disabled}
									checked={fieldLocal.includes(v.type)}
									onChange={toggleChecked}
								/>
								<span>{v.name}</span>
							</label>
						))}
					</div>
					<div>
						<button className='filter-apply' onClick={onClickSaveSearch}>
							Применить
						</button>
					</div>
				</nav>
			</div>
		</>
	);
};
