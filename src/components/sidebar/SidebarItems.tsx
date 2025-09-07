import { Home, LayoutDashboard, FileText, Globe, MessageCircle, Phone, Database } from "lucide-react";

interface SidebarItemsProps {
    name: string;
    url: string;
    icon: any;
}   

interface SidebarItemType {
    title: string;
    items: SidebarItemsProps[];
}

export const SidebarItem:SidebarItemType[] = [
  {
    title: "Home",
    items: [
      { name: "Create", url: "/create", icon: Home },
      { name: "OneTalk", url: "/onetalk", icon: MessageCircle },
      { name: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { name: "Product Details", url: "/details", icon: FileText },
    ],
  },
  {
    title: "Interface",
    items: [
      { name: "Web Widget", url: "/widget", icon: Globe },
      { name: "SMS/MMS", url: "/sms", icon: MessageCircle },
      { name: "RCS", url: "/rcs", icon: Database },
      { name: "Voice", url: "/voice", icon: Phone },
    ],
  },
  {
    title: "Knowledge Management",
    items: [
      { name: "Validate Assistant", url: "/validate", icon: FileText },
      { name: "Manage Teams", url: "/teams", icon: Database },
    ],
  },
];
