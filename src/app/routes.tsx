import { BarChart3, Camera, Dumbbell, Flame, LayoutDashboard, Settings, Target, User, Utensils } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface AppRoute {
  path: string;
  label: string;
  icon: LucideIcon;
}

export const appRoutes: AppRoute[] = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/gym', label: 'Gym', icon: Dumbbell },
  { path: '/calories', label: 'Calories', icon: Utensils },
  { path: '/goals', label: 'Goals', icon: Target },
  { path: '/progress', label: 'Progress', icon: Camera },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const primaryActions = [
  { label: 'Burn phase', icon: Flame },
];
