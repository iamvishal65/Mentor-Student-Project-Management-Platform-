import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const ProjectCard = ({ project }) => {
  return (
    <Card className="w-full min-w-0 min-h-[320px] flex flex-col">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">{project.title}</CardTitle>
        <span className="mx-auto w-fit rounded-full bg-muted px-2 py-0.5 text-xs">
          {project.status}
        </span>
      </CardHeader>
      <CardContent>
        <div className="h-40 w-full overflow-hidden rounded-md">
          <img
            src={project.img}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>
      </CardContent>
      <CardDescription>{project.description}</CardDescription>
      <CardFooter className="flex justify-between gap-3">
        <a href={project.repoLink}>Repository</a>
        {project.deployLink&&<a href={project.deployLink}>Live Demo</a>}
      </CardFooter>
    </Card>
  );
};
export default ProjectCard;
