import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import useCreateProjectDialog from "@/hooks/use-create-project-dialog";
import useConfirmDialog from "@/hooks/use-confirm-dialog";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { deleteProjectMutationFn } from "@/lib/api";
import PermissionsGuard from "../reusable/permission-guard";
import { Permissions } from "@/constant";
import {
  ArrowRight,
  Folder,
  Loader,
  MoreHorizontal,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { ConfirmDialog } from "../reusable/confirm-dialog";
import { toast } from "sonner";

export function NavProjects() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const queryClient = useQueryClient();
  const { isMobile } = useSidebar();
  const { onOpen } = useCreateProjectDialog();

  const { context, open, onOpenDialog, onCloseDialog } = useConfirmDialog();

  const [pageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: deleteProjectMutationFn,
  });
  const { data, isPending, isFetching, isError } = useGetProjectsQuery({
    pageNumber,
    pageSize,
  });

  const projects = data?.projects || [];
  const pagination = data?.pagination || {};
  const hasMore = pagination?.totalPages > pageNumber;

  const fetchNextPage = () => {
    if (isFetching || !hasMore) return;
    setPageSize((prev) => prev + 5);
  };

  const handleConfirm = () => {
    if (!context) return;

    mutate(
      {
        projectId: context?._id,
      },
      {
        onSuccess: (data) => {
          queryClient.invalidateQueries({
            queryKey: ["allprojects"],
          });
          toast.success(data.message);
          navigate(`/myProjects`);
          setTimeout(() => onCloseDialog(), 100);
        },
        onError: (error) => {
          toast.error(error);
        },
      },
    );
  };
  return (
    <>
      <SidebarGroup className="group-data-[collapsible=icon]:hidden">
        <SidebarGroupLabel className="w-full justify-between pr-0">
          <span>Projects</span>
        </SidebarGroupLabel>
        <SidebarMenu className="h-[320px] scrollbar overflow-y-auto bb02">
          {isError ? <div>Error Ocuured</div> : null}
          {isPending ? (
            <Loader className="w-5 h-5 animate-spin place-self-center" />
          ) : null}

          {!isPending && projects?.length == 0 ? (
            <div className="pl-3">
              <p className="text-xs text-muted-foreground">
                There is no projects yet. Projects you create will show up here.
              </p>
            </div>
          ) : (
            projects.map((item) => {
              const projectUrl = `/project/${item._id}`;
              return (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild isActive={projectUrl === pathname}>
                    <Link to={projectUrl}>
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <SidebarMenuAction showOnHover>
                        <MoreHorizontal />
                        <span className="sr-only">More</span>
                      </SidebarMenuAction>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-48 rounded-lg"
                      side={isMobile ? "bottom" : "right"}
                      align={isMobile ? "end" : "start"}
                    >
                      <DropdownMenuItem
                        onClick={() => navigate(`${projectUrl}`)}
                      >
                        <Folder className="text-muted-foreground" />
                        <span>view project</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        disabled={isLoading}
                        onClick={() => onOpenDialog(item)}
                      >
                        <Trash2 className="text-muted-foreground" />
                        <span>Delete Project</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </SidebarMenuItem>
              );
            })
          )}
          {hasMore && (
            <SidebarMenuItem>
              <SidebarMenuButton
                className="text-sidebar-foreground/70"
                disabled={isFetching}
                onCLick={fetchNextPage}
              >
                <MoreHorizontal className="text-sidebar-foreground/70" />
                <span>{isFetching ? "Loading..." : "More..."}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarGroup>

      <ConfirmDialog
        isOpen={open}
        isLoading={isLoading}
        onClose={onCloseDialog}
        onConfirm={handleConfirm}
        title="Delete Project"
        description={`Are you sure you want to delete ${context?.name || "this item"}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </>
  );
}
