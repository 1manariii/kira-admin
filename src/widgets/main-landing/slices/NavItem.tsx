import { FC, ReactNode } from "react";
import { Link, useLocation } from "react-router";

interface IProps {
  name: string;
  to: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export const NavItem: FC<IProps> = ({ name, to, icon, onClick }) => {
  const location = useLocation();
  return (
    <li className={`admin-layout__nav-item ${location.pathname.includes(to) ? 'active' : ''}`} onClick={onClick}>
      <Link to={to}>{icon}{name}</Link>
    </li>
  );
};
