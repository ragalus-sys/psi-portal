import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CreditCard,
  Dog,
  Heart,
  Home,
  Megaphone,
  MessageCircle,
  Settings,
  Shield,
  Sparkles,
  Users,
  Send,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  badge?: string;
  disabled?: boolean;
  external?: boolean;
  children?: NavItem[];
}

export const mainNavItems: NavItem[] = [
  { title: "Ogłoszenia", href: "/listings" },
  { title: "Rasy psów", href: "/breeds" },
  { title: "Hodowle", href: "/kennels" },
  { title: "Wydarzenia", href: "/wydarzenia" },
  { title: "AI Matching", href: "/matching" },
  { title: "Cennik", href: "/pricing" },
];

export const dashboardNavItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Moje psy", href: "/dashboard/dogs", icon: Dog },
  { title: "Hodowla", href: "/dashboard/kennels", icon: Building2 },
  { title: "Ogłoszenia", href: "/dashboard/listings", icon: Megaphone },
  { title: "Wydarzenia", href: "/dashboard/events", icon: Calendar },
  { title: "AI Matching", href: "/dashboard/matching", icon: Sparkles },
  { title: "Zapytania o krycie", href: "/dashboard/mating-requests", icon: Send },
  { title: "Społeczność", href: "/dashboard/community", icon: Users },
  { title: "Wiadomości", href: "/dashboard/messages", icon: MessageCircle },
  { title: "Powiadomienia", href: "/dashboard/notifications", icon: Bell },
];

export const settingsNavItems: NavItem[] = [
  { title: "Profil", href: "/dashboard/settings/profile", icon: Settings },
  { title: "Płatności", href: "/dashboard/settings/billing", icon: CreditCard },
  { title: "Powiadomienia", href: "/dashboard/settings/notifications", icon: Bell },
];

export const adminNavItems: NavItem[] = [
  { title: "Panel Admin", href: "/admin", icon: Shield },
  { title: "Użytkownicy", href: "/admin/users", icon: Users },
  { title: "Ogłoszenia", href: "/admin/listings", icon: Megaphone },
  { title: "Analityka", href: "/admin/analytics", icon: BarChart3 },
];
