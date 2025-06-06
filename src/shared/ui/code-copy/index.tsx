import { FC, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { MdContentCopy } from 'react-icons/md';
import { FormWrapper } from '../form/form-wrapper';
import { Input } from '../form/input';
import styles from './code.module.scss';

interface IProps {
	text?: string | null;
	label: string;
	onCopy?: () => void;
}
export const CodeCopy: FC<IProps> = ({ text, label, onCopy }) => {
	const methods = useForm();
	useEffect(() => {
		methods.setValue('text-copy', text);
	}, [text]);
	return (
		<FormWrapper methods={methods} style={{ width: '100%' }}>
			<div className={styles.wrapper}>
				<div>
					<Input
						control={methods.control}
						name='text-copy'
						label={label}
						placeholder={label}
						disabled
						error={methods.formState.errors}
					/>
				</div>
				{onCopy && <MdContentCopy onClick={onCopy} color='#333' />}
			</div>
		</FormWrapper>
	);
};
