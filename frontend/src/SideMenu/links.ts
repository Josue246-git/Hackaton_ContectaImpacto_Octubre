import {
  LucideIcon,
  ChartArea,
  Building2,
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
    name: 'Fundaciones',
    href: '/fundaciones',
    icon: Building2,
  },
];

export const links = {
  menuLinks,
};

export type LinksType = keyof typeof links; // "boardLinks" | "boardIdLinks"