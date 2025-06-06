import { FC } from 'react';
import { PromptText } from '../../../../../shared/ui/prompt-text';

interface IProps {
	text: string;
}
export const StarInfo: FC<IProps> = ({ text }) => {
	if (text === 'Уточняйте') {
		return (
			<p style={{ position: 'relative' }}>
				<PromptText text={'По запросу'} align='left' />
			</p>
		);
	}
	return <p style={{ color: '#8A7DE7' }}> {text?.replaceAll('*', '★')}</p>;
};
