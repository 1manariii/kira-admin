// shared/ui/NavIconItem.tsx
import { FC } from "react";

interface NavIconItemProps {
  href: string;
  isActive: boolean;
  icon: React.ReactNode;
  label: string;
  isMobile: boolean;
}

export const NavIconItem: FC<NavIconItemProps> = ({
  href,
  isActive,
  icon,
  label,
  isMobile,
}) => (
  <li className="referal-nav-bar__list-item">
    <a
      href={href}
      className={`referal-nav-bar__link ${isActive ? 'active' : ''}`}
      aria-label={label}
    >
      {icon}
      {!isMobile && <span>{label}</span>}
      {isMobile && (
        <span className="referal-nav-bar__tooltip">
          {label}
        </span>
      )}
    </a>
  </li>
);