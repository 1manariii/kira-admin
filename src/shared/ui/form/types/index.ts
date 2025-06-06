import {
	Control,
	FieldErrors,
	FieldValues,
	RegisterOptions
} from 'react-hook-form';
import { TCommon } from '../../../services/types';

export interface IPropsInput
	extends React.DetailedHTMLProps<
		React.InputHTMLAttributes<HTMLInputElement>,
		HTMLInputElement
	> {
	control: Control<any>;
	name: string;
	rules?: RegisterOptions<FieldValues, string>;
	errors?: FieldErrors<FieldValues>;
	file?: boolean;
	error?: FieldErrors<FieldValues> | string;
	label?: string;
	info?: string;
	mask?: string;
	textArea?: boolean;
	phone?: boolean;
	noMargin?: boolean;
	isPassword?: boolean;
	maxWidth?: string;
	mod?: 'small' | 'outline' | 'ultra_small';
	onClickEvent?: () => void;
}

//Select React
export type MyOptionType = TCommon.TOption & {
	label: string;
	value: string | number;
	flag?: string;
	extra?: Record<string, any>;
};

export interface IPropsSelect
	extends React.DetailedHTMLProps<
		React.InputHTMLAttributes<HTMLInputElement>,
		HTMLInputElement
	> {
	control: Control<any>;
	name: string;
	rules?: RegisterOptions<FieldValues, string>;
	errors?: FieldErrors<FieldValues>;
	file?: boolean;
	error?: FieldErrors<FieldValues> | string;
	label?: string;
	info?: string;
	classNamePrefix?: string;
	options: MyOptionType[] | TCommon.TOption[];
	isSearch?: boolean;
	styleSelect?: React.CSSProperties;
	withoutMargin?: boolean;
	isMulti?: boolean;
	onSelectChange?: (e: any) => void;
}

export interface IPropsSelectMulti extends IPropsSelect {
	messageNoOption?: string;
	maxCount?: number;
}
