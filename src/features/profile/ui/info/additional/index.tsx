import { useGetCompany } from '../../../../company/api';
import { useCompanyActions } from '../../../../company/api/useCompanyActions';
import { useGetCountries, useGetLanguages } from '../../../../utils/api';
import { forwardRef, useEffect, useRef, useState } from 'react';
import { URL_SITE } from '../../../../../shared/constants/constants';
import { useAlertMessage } from '../../../../../shared/hooks';
import { TCompany, TSupplier } from '../../../../../shared/services/types';
import { Button } from '../../../../../shared/ui/form/button';
import { MultiSelectAdditional } from '../../../../../shared/ui/form/custom-select';
import { MyOptionType } from '../../../../../shared/ui/form/types';
import { PromptText } from '../../../../../shared/ui/prompt-text';
import './ProfileInfoAdditional.scss';

interface IProps {
	additionalInfo?: TCompany.Response;
	partnerInfo?: TSupplier.DataDetail;
}

const ProfileInfoAdditional = forwardRef<any, IProps>(
	({ additionalInfo, partnerInfo }, ref) => {
		const [languagesData, setLanguagesData] = useState<MyOptionType[]>();
		const { addAlertMessage } = useAlertMessage();
		const [errors, setErrors] = useState('');

		const speakRef = useRef<any>([]);
		const correspondRef = useRef<any>([]);
		const { updateCompany } = useCompanyActions();
		const { companyData } = useGetCompany();
		const { data: countries } = useGetCountries();
		const { data: languages } = useGetLanguages();

		const fetchSelectData = async () => {
			const languagesResponseData = languages?.map(i => {
				const foundFlag = countries?.find(k => k.id === i.country_id);
				return {
					value: i.id,
					label: i.name,
					flag: URL_SITE + foundFlag?.flag
				};
			});
			setLanguagesData(languagesResponseData);
		};

		useEffect(() => {
			fetchSelectData();
		}, [countries, languages, additionalInfo]);

		useEffect(() => {
			if (additionalInfo) {
				speakRef.current = additionalInfo.speak_languages.map(v => v.id);
				correspondRef.current = additionalInfo.correspond_languages.map(
					v => v.id
				);
			}
		}, [additionalInfo]);

		const sendAdditional = async () => {
			let dataSpeak = [];
			let dataCorrespond = [];

			if (!!speakRef.current?.length || !!correspondRef.current?.length) {
				dataSpeak = speakRef.current?.map((i: any) => {
					return i.value || i.country_id;
				});
				dataCorrespond = correspondRef?.current?.map((i: any) => {
					return i.value || i.country_id;
				});
			}

			if (!dataSpeak.length && !dataCorrespond.length && !companyData) return;

			try {
				await updateCompany.mutateAsync({
					speak_languages_ids: dataSpeak.filter((item: any) => item),
					correspond_languages_ids: dataCorrespond.filter((item: any) => item)
				});
			} catch (error: any) {
				setErrors(error?.response?.data?.detail?.reason);
			}
		};

		const handleSpeakChange = (selectedOptions: any) => {
			speakRef.current = selectedOptions;
		};

		const handleCorrespondChange = (selectedOptions: any) => {
			correspondRef.current = selectedOptions;
		};

		useEffect(() => {
			const { isPending, isSuccess } = updateCompany;
			if (!isPending && isSuccess && partnerInfo) {
				addAlertMessage('Сохранено', 'success');
			}
		}, [
			updateCompany.isPending,
			updateCompany.isSuccess,
			updateCompany.error,
			partnerInfo
		]);

		return (
			<form
				onSubmit={e => {
					e.preventDefault();
					sendAdditional();
				}}
				className='profileadditional-form'
			>
				{errors && (
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '10px',
							paddingBottom: '1rem',
							paddingRight: '10px',
							color: '#f00'
						}}
					>
						<p>
							{errors} <span>*</span>
						</p>
						<div
							style={{ position: 'relative', width: '15px', height: '15px' }}
						>
							<PromptText text={'Заполните форму компании в разделе профиль'} />
						</div>
					</div>
				)}

				{languagesData ? (
					<div className='select-block'>
						<p>На каком языке вы можете вести диалог?</p>
						<MultiSelectAdditional
							onChange={handleSpeakChange}
							multiSelectOptions={languagesData}
							defaultRef={speakRef.current}
						/>
					</div>
				) : (
					<div className='input-block'>
						<p>На каком языке вы можете вести диалог?</p>
						<input className='disabled' disabled />
					</div>
				)}
				{languagesData ? (
					<div className='select-block'>
						<p>На каком языке вы можете переписываться?</p>
						<MultiSelectAdditional
							onChange={handleCorrespondChange}
							multiSelectOptions={languagesData}
							defaultRef={correspondRef.current}
						/>
					</div>
				) : (
					<div className='input-block'>
						<p>На каком языке вы можете переписываться?</p>
						<input className='disabled' disabled />
					</div>
				)}

				<div
					className='block-save'
					style={{ display: !partnerInfo ? 'none' : undefined }}
					ref={ref}
					onClick={e => {
						e.preventDefault();
						sendAdditional();
					}}
				>
					<Button className='btn'>Сохранить</Button>
				</div>
			</form>
		);
	}
);

export default ProfileInfoAdditional;
