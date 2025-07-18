interface IProps {
    onClick: ()=>void;
}

export default function CloseIcon({onClick}:IProps) {
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={onClick}
        >
            <path
                d="M25 15L15 25M15 15L24.9999 25"
                stroke="#8A7DE7"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <circle
                cx="20"
                cy="20"
                r="19.25"
                stroke="#8A7DE7"
                strokeOpacity="0.5"
                strokeWidth="1.5"
            />
        </svg>
    );
}
