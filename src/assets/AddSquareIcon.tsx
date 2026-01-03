import { FC } from "react";

interface IProps {
    width?: number;
    height?: number;
}

const AddSquareIcon:FC<IProps> = ({width=100, height=100}) => {
    return (
        <svg width={width} height={height} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M62.5 50.0001L50 50.0001M50 50.0001L37.5 50.0001M50 50.0001L50 37.5M50 50.0001L50 62.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M91.6663 50.0006C91.6663 69.6425 91.6663 79.4634 85.5644 85.5654C79.4625 91.6673 69.6415 91.6673 49.9997 91.6673C30.3578 91.6673 20.5369 91.6673 14.4349 85.5654C8.33301 79.4634 8.33301 69.6425 8.33301 50.0006C8.33301 30.3588 8.33301 20.5379 14.4349 14.4359C20.5369 8.33398 30.3578 8.33398 49.9997 8.33398C69.6415 8.33398 79.4625 8.33398 85.5644 14.4359C89.6216 18.4932 90.9812 24.1946 91.4367 33.334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    )
}

export default AddSquareIcon;