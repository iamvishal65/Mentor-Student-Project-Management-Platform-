import { Button } from "@/components/ui/button";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { FolderKanban, Home, Settings } from "lucide-react";
import { Link } from "react-router-dom";

export function NavMain() {
  const items = [
    {
      title: "Home",
      url: `/Home`,
      icon: Home,
    },
    {
      title: "All Projects",
      url: `/allProjects`,
      icon: FolderKanban
    },
    {
      title: "Settings",
      url: `/settings`,
      icon: Settings,
    },
  ];
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton isActive={item.url === pathname} asChild>
                <Link to={item.url} className="!text-[15px]">
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
