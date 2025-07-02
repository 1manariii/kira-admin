import clsx from 'clsx';
import { FC, useState } from 'react';
import { Controller } from 'react-hook-form';
import ReactInputMask from 'react-input-mask';
import PhoneInput from 'react-phone-input-2';
import { IPropsInput } from '../types';
import 'features/auth/ui/login/LoginForm.scss';
import { kMaxLength } from 'buffer';

export const Input: FC<IPropsInput> = ({
	error,
	required,
	disabled,
	control,
	name,
	className,
	label,
	rules,
	info,
	textArea,
	mask,
	isPassword,
	mod,
	phone,
	type = 'text',
	noMargin,
	onChange: onChangeInput,
	...props
}) => {
	const [showPassword, setShowPassword] = useState(false);
	const togglePasswordVisibility = () => {
		setShowPassword(!showPassword);
	};

	const getTypeInput = (value: string): React.HTMLInputTypeAttribute => {
		if (isPassword) {
			return showPassword ? 'text' : 'password';
		}
		if (type === 'time') return 'text';
		return type;
	};

	const errorMessage =
		typeof error === 'string' ? error : error?.[name]?.message;

	const formatTime = (e: React.ChangeEvent<HTMLInputElement>) => {
		const input = e.target;
		input.value = input.value.replace(/\D/g, '');
		if (input.value.length >= 4) {
			const hours = input.value.slice(0, 2);
			const minutes = input.value.slice(2, 4);
			const validHours = Math.min(parseInt(hours), 23);
			const validMinutes = Math.min(parseInt(minutes), 59);
			input.value = `${String(validHours).padStart(2, '0')}:${String(
				validMinutes
			).padStart(2, '0')}`;
		} else if (input.value.length === 2) {
			input.value = input.value + ':';
		}
	};

	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({ field: { value: valueForm, onChange, onBlur } }) => {
				const value = valueForm || '';
				const onChangeValueInput = (e: any) => {
					// Если это textarea и есть maxLength — проверяем длину
					if (textArea && props.maxLength && e.target.value.length > props.maxLength) {
						e.target.value = e.target.value.slice(0, props.maxLength);
					}
					onChange(e);
					onChangeInput?.(e);
				};

				return (
					<div
						className={clsx(
							'input-block',
							className,
							mod,
							noMargin && 'no-margin',
							!label && 'no-label'
						)}
						style={{ border: errorMessage ? '1px solid red' : '' }}
					>
						{phone ? (
							<PhoneInput
								value={value}
								placeholder=''
								onChange={onChangeValueInput}
								containerClass={clsx('input-phone', value && 'active')}
								disabled={disabled}
								inputClass={clsx(value && 'active')}
							/>
						) : mask ? (
							// @ts-ignore
							<ReactInputMask
								onBlur={onBlur}
								required={required}
								value={value}
								onChange={onChangeValueInput}
								style={{ paddingTop: '15px' }}
								className='input-phone'
								mask={mask}
								disabled={disabled}
							/>
						) : textArea ? (
							<div className={clsx('textarea-block', value && 'active')}>
								<textarea
									onBlur={onBlur}
									style={{
										color: errorMessage ? 'red' : '',
										fontSize: errorMessage ? '14px' : ''
									}}
									disabled={disabled}
									name={name}
									value={value}
									onChange={onChangeValueInput}
									required={required}
									maxLength={props.maxLength} // HTML5 ограничение
								/>
								{/* Счётчик символов */}
								{props.maxLength && (
									<div className={`char-counter ${value?.length===props.maxLength ? 'char-counter-red' : 'char-counter-black'}`}>
										{value?.length || 0} / {props.maxLength}
									</div>
								)}
							</div>
						) : (
							<input
								style={{
									color: errorMessage ? 'red' : '',
									fontSize: errorMessage ? '14px' : '',
									appearance: 'none'
								}}
								name={name}
								onBlur={onBlur}
								disabled={disabled}
								value={value}
								type={getTypeInput(value)}
								onInput={type === 'time' ? formatTime : undefined}
								onChange={onChangeValueInput}
								required={required}
								className={clsx(value && 'active')}
								{...(type === 'time' ? { min: '00:00', max: '23:59' } : {})}
							/>
						)}

						<div
							className={clsx('input-placeholder', mask && value && 'active')}
						>
							{label}
							{required && <span> *</span>}
						</div>

						{isPassword && (
							<button
								type='button'
								className='show-password'
								onClick={() => togglePasswordVisibility()}
							>
								{showPassword ? (
									<svg
										width='28'
										height='28'
										viewBox='0 0 28 28'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											d='M10.5002 5.20297C11.5636 4.86471 12.729 4.66675 14.0002 4.66675C18.879 4.66675 22.1995 7.5829 24.1795 10.1551C25.171 11.4434 25.6668 12.0875 25.6668 14.0001C25.6668 15.9127 25.171 16.5568 24.1795 17.845C22.1995 20.4173 18.879 23.3334 14.0002 23.3334C9.1213 23.3334 5.80079 20.4173 3.82087 17.845C2.82929 16.5568 2.3335 15.9127 2.3335 14.0001C2.3335 12.0875 2.82929 11.4434 3.82087 10.1551C4.3823 9.42575 5.05152 8.66871 5.8335 7.95835'
											stroke='#333333'
											strokeWidth='1.5'
											strokeLinecap='round'
										/>
										<path
											d='M17.5 14C17.5 15.933 15.933 17.5 14 17.5C12.067 17.5 10.5 15.933 10.5 14C10.5 12.067 12.067 10.5 14 10.5C15.933 10.5 17.5 12.067 17.5 14Z'
											stroke='#333333'
											strokeWidth='1.5'
										/>
									</svg>
								) : (
									<svg
										xmlns='http://www.w3.org/2000/svg'
										width='28'
										height='28'
										viewBox='0 0 28 28'
										fill='none'
									>
										<path
											d='M3.02285 7.87131C2.85969 7.49059 2.41878 7.31422 2.03806 7.47739C1.65733 7.64056 1.48097 8.08147 1.64414 8.46219L3.02285 7.87131ZM18.1852 15.5502L17.9105 14.8523V14.8523L18.1852 15.5502ZM10.4437 15.9593C10.6697 15.6121 10.5713 15.1475 10.2241 14.9216C9.87696 14.6957 9.41238 14.794 9.18647 15.1412L10.4437 15.9593ZM7.53819 17.6744C7.31228 18.0216 7.4106 18.4861 7.75779 18.7121C8.10498 18.938 8.56956 18.8396 8.79547 18.4925L7.53819 17.6744ZM26.3562 8.46219C26.5194 8.08147 26.343 7.64056 25.9623 7.47739C25.5815 7.31422 25.1406 7.49059 24.9775 7.87131L26.3562 8.46219ZM22.1668 12.9837L21.6536 12.4369V12.4369L22.1668 12.9837ZM23.3865 15.2641C23.6794 15.5569 24.1543 15.5569 24.4472 15.2641C24.7401 14.9712 24.7401 14.4963 24.4472 14.2034L23.3865 15.2641ZM13.2502 19.2501C13.2502 19.6643 13.5859 20.0001 14.0002 20.0001C14.4144 20.0001 14.7502 19.6643 14.7502 19.2501H13.2502ZM19.2049 18.4925C19.4308 18.8396 19.8953 18.938 20.2425 18.7121C20.5897 18.4861 20.688 18.0216 20.4621 17.6744L19.2049 18.4925ZM6.36383 13.5141C6.65672 13.2212 6.65672 12.7463 6.36383 12.4534C6.07093 12.1605 5.59606 12.1605 5.30317 12.4534L6.36383 13.5141ZM3.55317 14.2034C3.26027 14.4963 3.26027 14.9712 3.55317 15.2641C3.84606 15.5569 4.32093 15.5569 4.61383 15.2641L3.55317 14.2034ZM14.0002 15.5834C10.1929 15.5834 7.46149 13.6864 5.65392 11.7397C4.75036 10.7667 4.0882 9.79125 3.65244 9.05918C3.43499 8.69385 3.27508 8.39109 3.17066 8.18225C3.11847 8.07788 3.08023 7.99714 3.05567 7.94396C3.04339 7.91738 3.03454 7.8977 3.02908 7.88543C3.02635 7.87929 3.02447 7.875 3.02343 7.87263C3.02291 7.87144 3.02261 7.87073 3.02251 7.87051C3.02246 7.8704 3.02247 7.87041 3.02253 7.87054C3.02255 7.87061 3.02264 7.8708 3.02265 7.87083C3.02275 7.87105 3.02285 7.87131 2.3335 8.16675C1.64414 8.46219 1.64427 8.4625 1.64442 8.46285C1.64449 8.46301 1.64465 8.46339 1.64479 8.4637C1.64506 8.46433 1.64538 8.46509 1.64576 8.46596C1.64652 8.46772 1.6475 8.46997 1.6487 8.47271C1.65109 8.47819 1.65435 8.48561 1.65849 8.49493C1.66677 8.51355 1.67857 8.53973 1.69392 8.57296C1.72462 8.63941 1.76955 8.73413 1.82902 8.85307C1.9479 9.09084 2.12523 9.42611 2.36351 9.8264C2.83921 10.6256 3.56246 11.6918 4.55473 12.7604C6.53884 14.8971 9.64072 17.0834 14.0002 17.0834V15.5834ZM17.9105 14.8523C16.7645 15.3034 15.4652 15.5834 14.0002 15.5834V17.0834C15.6617 17.0834 17.147 16.7649 18.4599 16.2481L17.9105 14.8523ZM9.18647 15.1412L7.53819 17.6744L8.79547 18.4925L10.4437 15.9593L9.18647 15.1412ZM25.6668 8.16675C24.9775 7.87131 24.9775 7.87116 24.9776 7.87102C24.9776 7.87099 24.9777 7.87086 24.9777 7.87079C24.9778 7.87065 24.9778 7.87056 24.9778 7.8705C24.9779 7.87038 24.9779 7.87042 24.9778 7.87061C24.9776 7.87099 24.9772 7.87198 24.9765 7.87357C24.9751 7.87674 24.9726 7.88231 24.9691 7.89018C24.9621 7.90592 24.9508 7.93088 24.9352 7.96435C24.904 8.03132 24.8556 8.13226 24.7896 8.26165C24.6575 8.5206 24.4556 8.89247 24.1809 9.33326C23.6303 10.217 22.7946 11.3658 21.6536 12.4369L22.6801 13.5306C23.9407 12.3474 24.8551 11.0877 25.454 10.1265C25.7541 9.64484 25.9769 9.23514 26.1258 8.94314C26.2003 8.79705 26.2565 8.68017 26.2947 8.59818C26.3138 8.55718 26.3285 8.52487 26.3387 8.50198C26.3438 8.49053 26.3478 8.48143 26.3507 8.47477C26.3522 8.47144 26.3534 8.46872 26.3543 8.46662C26.3547 8.46557 26.3551 8.46467 26.3554 8.46393C26.3556 8.46356 26.3557 8.46323 26.3559 8.46294C26.3559 8.4628 26.356 8.46261 26.356 8.46254C26.3561 8.46236 26.3562 8.46219 25.6668 8.16675ZM21.6536 12.4369C20.6424 13.3859 19.3998 14.2661 17.9105 14.8523L18.4599 16.2481C20.1614 15.5784 21.5613 14.5807 22.6801 13.5306L21.6536 12.4369ZM21.6365 13.5141L23.3865 15.2641L24.4472 14.2034L22.6972 12.4534L21.6365 13.5141ZM13.2502 16.3334V19.2501H14.7502V16.3334H13.2502ZM17.5566 15.9593L19.2049 18.4925L20.4621 17.6744L18.8139 15.1412L17.5566 15.9593ZM5.30317 12.4534L3.55317 14.2034L4.61383 15.2641L6.36383 13.5141L5.30317 12.4534Z'
											fill='#333333'
										/>
									</svg>
								)}
							</button>
						)}

						{info && (
							<>
								<div className='input-note'>
									<svg
										width='18'
										height='18'
										viewBox='0 0 18 18'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											d='M7.59375 6.65625C7.59375 5.8796 8.22335 5.25 9 5.25C9.77665 5.25 10.4062 5.8796 10.4062 6.65625C10.4062 7.17183 10.1288 7.62261 9.71502 7.86741C9.35853 8.07832 9 8.39829 9 8.8125V9.75'
											stroke='#777777'
											strokeLinecap='round'
										></path>
										<circle cx='9' cy='12' r='0.75' fill='#777777'></circle>
										<path
											d='M5.25 2.50337C6.35315 1.86523 7.63392 1.5 9 1.5C13.1421 1.5 16.5 4.85786 16.5 9C16.5 13.1421 13.1421 16.5 9 16.5C4.85786 16.5 1.5 13.1421 1.5 9C1.5 7.63392 1.86523 6.35315 2.50337 5.25'
											stroke='#777777'
											strokeLinecap='round'
										></path>
									</svg>
								</div>
								<div className='input-note-desc'>{info}</div>
							</>
						)}

						<div className='input-error'>
							{errorMessage && (
								// @ts-ignore
								<span>{errorMessage}</span>
							)}
						</div>
					</div>
				);
			}}
		/>
	);
};