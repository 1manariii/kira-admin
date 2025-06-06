import React, { PropsWithChildren } from 'react';
import { Link } from 'react-router';
import { getFullUrlForRoute } from '../../hooks/findRouteSubdomain';

interface IProps extends PropsWithChildren {
	to: string;
	external?: boolean;
	className?: string;
	useSmartRouting?: boolean;
}

export const CustomLink: React.FC<IProps> = ({
	to,
	external = false,
	children,
	className,
	useSmartRouting = true
}) => {
	if (external) {
		return (
			<a href={to} rel='noopener noreferrer' className={className}>
				{children}
			</a>
		);
	}

	const isAbsoluteUrl = to.startsWith('http') || to.startsWith('//');
	
	if (isAbsoluteUrl) {
		return (
			<a href={to} rel='noopener noreferrer' className={className}>
				{children}
			</a>
		);
	}
	
	if (useSmartRouting && typeof window !== 'undefined') {
		const fullUrl = getFullUrlForRoute(to);
		const currentUrlWithPath = window.location.href;
		const currentUrlObj = new URL(currentUrlWithPath);
		const targetUrlObj = new URL(fullUrl);
		
		if (currentUrlObj.host !== targetUrlObj.host) {
			return (
				<a href={fullUrl} className={className}>
					{children}
				</a>
			);
		}
	}
	
	return <Link to={to} className={className}>{children}</Link>;
};
