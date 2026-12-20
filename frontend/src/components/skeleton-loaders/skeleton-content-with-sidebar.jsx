/**
 * A page placeholder with a wide article column next to a sidebar of two cards.
 */
import { Skeleton } from "@/components/ui/skeleton";

const LINKS = ["link-1", "link-2", "link-3", "link-4"];

const SkeletonContentWithSidebar = () => (
  <div className="grid w-full max-w-5xl grid-cols-3 gap-8">
    <div className="col-span-2 flex flex-col gap-6">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-64 w-full" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </div>
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-md border p-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="flex flex-col gap-3 rounded-md border p-4">
        <Skeleton className="h-5 w-32" />
        {LINKS.map((link) => (
          <div className="flex items-center gap-2" key={link}>
            <Skeleton className="size-8 rounded-md" />
            <Skeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default SkeletonContentWithSidebar;
