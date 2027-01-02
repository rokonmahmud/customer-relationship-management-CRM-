import { Link } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid, UserPlus, UserCheckIcon} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {index as ProductIndedx} from '@/actions/App/Http/Controllers/ProductController'
import {index as CustomerIndex} from '@/actions/App/Http/Controllers/CustomerController'
import {create as CustomerCreate} from '@/actions/App/Http/Controllers/CustomerController'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';

const mainNavItems = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Products',
        href: ProductIndedx(),
        icon: LayoutGrid,
    },
    {
        title: 'Manage Customers',
        href: CustomerIndex(),
        icon: UserPlus,
    },
    {
        title: 'Add Customers',
        href: CustomerCreate(),
        icon: UserPlus,
    },
    {
        title: 'Manage Employee',
        href: '',
        icon: UserCheckIcon,
    },
    {
        title: 'Add Employee',
        href: '',
        icon: UserPlus,
    },
    
];

const footerNavItems = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
