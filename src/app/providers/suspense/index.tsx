import { FC, PropsWithChildren, Suspense } from 'react';
import { Loader } from '../../../shared/ui/loader';
import 'app/styles/App.scss'
import 'app/styles/index.scss'
import 'app/styles/variables.css'
import 'widgets/header/Header.scss'
import 'assets/input.scss'
import 'shared/ui/form/custom-select/CustomSelect.scss'
import 'features/header/ui/language-flags/LanguagesFlags.scss';

export const SuspenseWrapper: FC<PropsWithChildren> = ({ children }) => {
	return <Suspense fallback={<Loader isAbsolute/>}>{children}</Suspense>;
};
