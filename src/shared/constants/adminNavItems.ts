import {
  CompanyIcon,
  RequestSuppliersIcon,
  TariffsIcon,
  UserIcon,
} from "assets/ProfileLogos";
import type { JSX } from "react";

export interface AdminNavItem {
  name: string;
  path: string; // или '/', '/users', '/companies' и т.д.
  icon: () => JSX.Element;
}

export const ADMIN_NAV_ITEMS: readonly AdminNavItem[] = [
  { name: "Пользователи", path: "/users", icon: UserIcon },
  { name: "Компании", path: "/companies", icon: CompanyIcon },
  { name: "Типы компаний", path: "/types-company", icon: CompanyIcon },
  { name: "Подписки", path: "/subscription", icon: RequestSuppliersIcon },
  { name: "Тарифы", path: "/tariff", icon: TariffsIcon },
  { name: "Возможности тарифа", path: "/feature", icon: TariffsIcon },
];

export type AdminRoutePath = (typeof ADMIN_NAV_ITEMS)[number]["path"];
