import GithubOauthButton from "@/components/auth/Github.oauth-button";
import ProjectCard from "@/components/project/Project-card";
import { Button } from "@/components/ui/button";
import ScrollArea, { ScrollBar } from "@/components/ui/scroll-area";
import useOpenRepositoriestDialog from "@/hooks/use-open-repos";
import { Plus } from "lucide-react";

const MyProjects = () => {
  const { onOpen } = useOpenRepositoriestDialog();
  return (
    <ScrollArea>
      <div className="flex flex-col gap-6 py-6 px-3 md:px-5">
        {/*Header*/}
        <div className="flex justify-end w-full">
          {user.githubConnection ? (
            <div className="flex flex-col gap-4">
              <GithubOauthButton label="connect" />
            </div>
          ) : (
            <div>
              <Button disabled={isPending} onClick={onOpen}>
                {isPending && <Loader className="animate-spin" />}
                {Plus}
                Project
              </Button>
            </div>
          )}
        </div>
        {/*card*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-2">
          {project?.length > 0 ? (
            project.map((item) => (
              <div key={item._id}>
                <ProjectCard project={item} />
              </div>
            ))
          ) : (
            <span className="col-span-full flex items-center justify-center">
              No projects
            </span>
          )}
        </div>
        {/*pagination*/}
        <div></div>
      </div>
      <ScrollBar />
    </ScrollArea>
  );
};
export default MyProjects;
