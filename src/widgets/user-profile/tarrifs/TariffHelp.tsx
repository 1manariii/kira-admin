import { FC } from 'react';
import { PromptText } from '../../../shared/ui/prompt-text';

interface IProps {
	value: string;
}

export const TariffHelp: FC<IProps> = ({ value }) => {
	if (!value) return null;

	return <PromptText className={'tariff-prompt'} text={value} align='left' />;
};
