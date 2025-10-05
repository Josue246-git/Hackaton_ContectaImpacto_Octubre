import { Circle } from 'lucide-react';
import {
  LucideIcon,
  ChartArea,
  Building2,
  CircleUser,
  LayoutList,
  Building,
  ScrollText,
  HandCoins,
  ChevronsRightLeft,
  FileText,
} from 'lucide-react';

export type LinkItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

const menuLinks: LinkItem[] = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: ChartArea,
  },
  {
    name: 'Ver Reportes',
    href: '/ver-reportes',
    icon: ScrollText,
  },
  {
    name: 'Plantillas',
    href: '/plantillas',
    icon: LayoutList,
  },
  {
    name: 'Fundaciones',
    href: '/fundaciones',
    icon: Building2,
  },
  {
    name: 'Pagos',
    href: '/pagos',
    icon: HandCoins,
  },

  {
    name: '-',
    href: '',
    icon: Circle,
  },

  {
    name: 'Usuarios',
    href: '/usuarios',
    icon: CircleUser,
  },

  {
    name: '-',
    href: '',
    icon: Circle,
  },

  {
    name: 'Mi Fundacion',
    href: '/mi-fundacion',
    icon: Building,
  },
  {
    name: 'Mis Reportes',
    href: '/fundacion-reportes',
    icon: FileText,
  },
  
];

export const links = {
  menuLinks,
};

export type LinksType = keyof typeof links; // "boardLinks" | "boardIdLinks"