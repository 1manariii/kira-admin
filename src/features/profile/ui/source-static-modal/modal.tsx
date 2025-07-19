import React, { useEffect } from 'react';
import './modal.style.scss';
import CloseIcon from './components/icons/CloseIcon';

interface ModalProps {
    open: boolean;
    title: string;
    children: React.ReactNode;
    subTitle?: string;
    footer?: React.ReactNode;
    setShow: () => void;
}

export default function Modal({ open, title, subTitle, children, footer, setShow }: ModalProps) {
    useEffect(() => {
        console.log(open)
    }, [open])
    return (
        <div className={`modal__full${open ? '-isVisible' : ''}`}>
            <div className={`modal__full-wrapper${open ? '-isVisible' : ''}`}>
                <div className="modal__full-head">
                    <div className="modal__head-close">
                        <CloseIcon onClick={setShow} />
                    </div>
                </div>
                <div className='modal__full-content'>
                    <div className="modal__head-title">{title}</div>
                    {subTitle ? <div className="modal__head-subtitle">{subTitle}</div> : null}
                    <div className='modal__full-content__wrapper'>
                        {children}
                    </div>
                </div>
                {footer ? <div className='modal__full-footer'>
                    <div className="modal__full-footer__content">{footer}</div>
                </div> : null}
            </div>
        </div>
    );
}
