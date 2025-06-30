import React from 'react';
import { Link } from 'react-router';
import { getFullUrlForRoute } from '../../hooks/findRouteSubdomain';

interface IProps extends React.PropsWithChildren<{
    to: string;
    external?: boolean;
    className?: string;
    useSmartRouting?: boolean;
}> {}

export const CustomLink: React.FC<IProps> = ({
    to,
    external = false,
    children,
    className,
    useSmartRouting = true
}) => {
    if (external) {
        return (
            <a href={to} rel="noopener noreferrer" target="_blank" className={className}>
                {children}
            </a>
        );
    }

    const isAbsoluteUrl = to.startsWith('http') || to.startsWith('//');

    if (isAbsoluteUrl) {
        return (
            <a href={to} rel="noopener noreferrer" target="_blank" className={className}>
                {children}
            </a>
        );
    }

    if (useSmartRouting && typeof window !== 'undefined') {
        let fullUrl: string;
        try {
            fullUrl = getFullUrlForRoute(to);
        } catch (e) {
            console.error('Invalid URL in getFullUrlForRoute:', to);
            return <Link to={to} className={className}>{children}</Link>;
        }

        let targetUrlObj: URL;
        try {
            targetUrlObj = new URL(fullUrl, window.location.origin);
        } catch (e) {
            console.error('Invalid fullUrl:', fullUrl);
            return <Link to={to} className={className}>{children}</Link>;
        }

        const currentUrlObj = new URL(window.location.href);

        if (currentUrlObj.host !== targetUrlObj.host) {
            return (
                <a href={fullUrl} rel="noopener noreferrer" target="_blank" className={className}>
                    {children}
                </a>
            );
        }
    }

    return <Link to={to} className={className}>{children}</Link>;
};