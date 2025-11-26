'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart, FileText, LayoutDashboard, LucideIcon, Mail, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/lib/types';

const navItems: NavItem[] = [
  { title: 'Panel de Control', href: '/', icon: LayoutDashboard },
  { title: 'Campañas', href: '/campaigns', icon: Mail },
  { title: 'Plantillas', href: '/templates', icon: FileText },
  { title: 'Mis Reportes', href: '/reports', icon: BarChart },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            PhishDefender
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.title, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
