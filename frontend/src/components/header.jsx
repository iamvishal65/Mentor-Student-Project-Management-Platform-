import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";
import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const getPageLabel = () => {
    if (pathname.includes("/myProject/")) return "Project";
    if (pathname.includes("/settings")) return "Settings";
    if (pathname.includes("/message")) return "Message";
    if (pathname.includes("/allProject")) return "All-Project";
    if (pathname.includes("/profile")) return "Profile";
    return null;
  };

  const pageHeading=getPageLabel(pathname);
  const toMessage = () => {
    navigate("/message");
  };
  return (
    <header className="flex stickytop-0 z-[50] bg-white dark:bg-gray-900 h-14 shrink-0 items-center border-b">
      <div className="flex flex-1 items-center gap-3 px-4">
        {/* Sidebar Toggle */}
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-5" />

        {/* Breadcrumb */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block text-[15px] font-medium">
              {pageHeading ? (
                <BreadcrumbLink asChild>
                  <Link
                    to={`/home`}
                    className="hover:text-primary transition-colors"
                  >
                    Home
                  </Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="line-clamp-1 text-primary font-semibold">
                  Home
                </BreadcrumbPage>
              )}

              {pageHeading && (
                <>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem className="text-[15px] font-semibold">
                    <BreadcrumbPage className="line-clamp-1 text-primary">
                      {pageHeading}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex flex-1 min-w-0 items-center gap-3 px-4">
        <div className="flex-1 min-w-0"></div>
        <div className="flex shrink-0 items-centre gap-3">
          <Button onClick={toMessage} varient="ghost" size="icon">
            <MessageCircle className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
