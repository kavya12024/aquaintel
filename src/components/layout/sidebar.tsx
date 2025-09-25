'use client';

import {
  Sidebar as SidebarPrimitive,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  HeartPulse,
  Droplets,
  Map,
  Newspaper,
  MessageCircle,
  Settings,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '../logo';
import { UserNav } from './user-nav';
import React from 'react';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/health', label: 'Health Reports', icon: HeartPulse },
  { href: '/water', label: 'Water Quality', icon: Droplets },
  { href: '/map', label: 'Outbreak Map', icon: Map },
  { href: '/news', label: 'News Verifier', icon: Newspaper },
  { href: '/chat', label: 'Chatbot', icon: MessageCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <SidebarPrimitive collapsible="icon">
      <SidebarHeader className="border-b">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                as={Link}
                href={item.href}
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <React.Fragment>
                  <item.icon />
                  <span>{item.label}</span>
                </React.Fragment>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 hidden group-data-[state=collapsed]:block">
        <UserNav />
      </SidebarFooter>
    </SidebarPrimitive>
  );
}
