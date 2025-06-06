import React from 'react'
import packageInfo from '../../../package.json'
import styles from './styles.module.scss'

export const VersionBlock = () => {
	const version = packageInfo?.version
	const description = packageInfo?.description

	return <div className={styles.version}>{version } {description}</div>
}
