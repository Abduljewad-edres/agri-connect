import {
  Home,
  ShoppingBag,
  LayoutGrid,
  Users,
  FileText,
  Newspaper,
  Truck,
  Info,
  Mail,
} from 'lucide-react';

export const NAV_ITEMS = [
  { to: '/', key: 'nav_home', Icon: Home },
  { to: '/products', key: 'nav_products', Icon: ShoppingBag },
  { to: '/categories', key: 'nav_categories', Icon: LayoutGrid },
  { to: '/farmers', key: 'nav_farmers', Icon: Users },
  { to: '/articles', key: 'nav_articles', Icon: FileText },
  { to: '/news', key: 'nav_news', Icon: Newspaper },
  { to: '/track', key: 'nav_track', Icon: Truck },
  { to: '/about', key: 'nav_about', Icon: Info },
  { to: '/contact', key: 'nav_contact', Icon: Mail },
];
