'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings as SettingsIcon,
  LogOut,
  ArrowLeft,
  Package2
} from 'lucide-react';
import { AdminAuthGuard } from '@/components/admin-auth-guard';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarFooter
} from '@/components/ui/sidebar';
import { auth } from '@/lib/firebase';
import { Logo } from '@/components/icons';
import { usePathname } from 'next/navigation';

const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { href: '/admin/settings', label: 'Settings', icon: SettingsIcon },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleSignOut = async () => {
    await auth.signOut();
  };

  return (
    <AdminAuthGuard>
       <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex h-12 items-center justify-center p-2 group-data-[collapsible=icon]:hidden">
                <Logo className="h-7 w-auto text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]" />
            </div>
            <div className="hidden h-12 items-center justify-center p-2 group-data-[collapsible=icon]:flex">
                <Package2 className="size-7 text-primary" />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} legacyBehavior passHref>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={{ children: item.label }}
                      size="lg"
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link href="/" legacyBehavior passHref>
                        <SidebarMenuButton tooltip={{ children: 'Back to Store' }} size="lg">
                            <ArrowLeft />
                            <span>Back to Store</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleSignOut} tooltip={{ children: 'Sign Out' }} size="lg" className="hover:!bg-destructive/20 hover:!text-destructive">
                        <LogOut />
                        <span>Sign Out</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <div className="p-4 sm:p-6 md:p-8">
             {children}
            </div>
        </SidebarInset>
      </SidebarProvider>
    </AdminAuthGuard>
  );
}
