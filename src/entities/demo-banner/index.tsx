import { useState, useEffect } from 'react';
import { IoMdClose } from 'react-icons/io';
import styles from './demoBanner.module.scss';
import Cookies from 'js-cookie';

export const DemoBanner = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true); // Только на клиенте window будет доступен
    }, []);

    const onClose = () => {
        setIsOpen(false);
    };

    if (!isOpen) return null;

    const onClick = () => {
        const isAuthApp = Cookies.get('kira_login');
        const token = Cookies.get('kira_access_token');

        const currentHost = window.location.hostname;
        const protocol = window.location.protocol;
        const port = window.location.port ? `:${window.location.port}` : '';

        const isLocalhost =
            currentHost === 'localhost' || currentHost.endsWith('.localhost');
        let baseDomain;

        if (isLocalhost) {
            baseDomain = 'localhost';
        } else {
            const parts = currentHost.split('.');
            baseDomain = parts.slice(-2).join('.');
        }

        const targetHost = `id.${baseDomain}`;
        const targetPath = isAuthApp ? '/login' : '/register';
        const targetUrl = `${protocol}//${targetHost}${port}${targetPath}`;

        if (!token) {
            window.location.href = targetUrl;
        }
    };

 const onClickTarif = () => {
        const isAuthApp = Cookies.get('kira_login');
        const token = Cookies.get('kira_access_token');

        const currentHost = window.location.hostname;
        const protocol = window.location.protocol;
        const port = window.location.port ? `:${window.location.port}` : '';

        const isLocalhost =
            currentHost === 'localhost' || currentHost.endsWith('.localhost');
        let baseDomain;

        if (isLocalhost) {
            baseDomain = 'localhost';
        } else {
            const parts = currentHost.split('.');
            baseDomain = parts.slice(-2).join('.');
        }

        const targetHost = `id.${baseDomain}`;
        const targetPath = isAuthApp ? '/login' : '/register';
        const targetUrl = `${protocol}//${targetHost}${port}${targetPath}`;

        if (!token) {
            window.location.href = targetUrl;
        }
    };

    if (!isClient) {
        return null; // Не рендерим баннер на сервере
    }

    return (
        <div className={styles.wrapper}>
            Для получения демо-доступа к полному функционалу платформы на 28 дней, пожалуйста, зарегистрируйтесь. 
            пожалуйста, <a onClick={onClick}>зарегистрируйтесь.</a> <br />
            Бесплатный тариф для поставщиков и производителей - <a href="/account/tariffs" onClick={onClickTarif}>подключить.</a>
            <div className={styles.close} onClick={onClose}>
                <IoMdClose />
            </div>
        </div>
    );
};