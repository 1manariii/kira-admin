import React from 'react'
import styles from './styles.module.scss'
import { SmartLink } from '../../shared/ui/smart-link'
import { Route } from '../../+types/root';

export function meta({}: Route.MetaArgs) {
  return [
	{ name: "prerender-status-code ", content: "404" },
  ];
}

export const NotFoundPreview = () => {
	return (
		<>
			<div className={styles.wrapper}>
				<div className={styles.block}>
					<div className={styles.main}>404</div>
					<div className={styles.second}>Страница не найдена</div>
					<button>
						<SmartLink to={'/'}>Главная</SmartLink>
					</button>
				</div>
			</div>
		</>
	)
}
