import { lazy } from 'react'
import {
    Home,
    BarChart3,
    Users,
    Settings,
    HelpCircle,
    ShoppingBag
} from 'lucide-react'

const Dashboard = lazy(() => import('../pages/Dashboard'))
const Projects = lazy(() => import('../pages/Projects'))
const Team = lazy(() => import('../pages/Team'))
const Reports = lazy(() => import('../pages/Reports'))
const Billing = lazy(() => import('../pages/Billing'))
const SettingsPage = lazy(() => import('../pages/Settings'))
const Support = lazy(() => import('../pages/Support'))

export const routes = [
    {
        path: '/',
        label: 'Dashboard',
        icon: Home,
        component: Dashboard
    },
    {
        path: '/projects',
        label: 'Projects',
        icon: ShoppingBag,
        component: Projects
    },
    {
        path: '/team',
        label: 'Team',
        icon: Users,
        component: Team
    },
    {
        path: '/reports',
        label: 'Reports',
        icon: BarChart3,
        component: Reports
    },
    {
        path: '/billing',
        label: 'Billing',
        icon: ShoppingBag,
        component: Billing
    },
    {
        path: '/settings',
        label: 'Settings',
        icon: Settings,
        component: SettingsPage
    },
    {
        path: '/support',
        label: 'Support',
        icon: HelpCircle,
        component: Support
    }
]