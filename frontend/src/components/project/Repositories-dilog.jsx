import { fetchRepositeriesFn } from "@/lib/api";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command";
import { Dialog, DialogContent } from "../ui/dialog";
import useCreateProjectDialog from "@/hooks/use-create-project-dialog";
import useOpenRepositoriestDialog from "@/hooks/use-open-repos";

const Repositories = ({ repos }) => {
  const { mutate, isPending } = useMutation({
      mutationFn: fetchRepositeriesFn,
    });
    const {onOpen}=useCreateProjectDialog();
    const {onClose}=useOpenRepositoriestDialog();
  function handleRepositorySelect(values){
    if(isPending)return;

    mutate(values,{
      onSuccess:()=>{
        toast.success(data.message);
        setTimeout(() => onClose(), 500);
        onOpen();
        
      },
      onError: (error) => {
        toast.error(error);
      }
    })
    mutate(values, {
      onSuccess: () => {
        console.log("logged in");

        const destination = from
          ? `${from.pathname}${from.search}${from.hash}`
          : "/home";
        navigate(destination, { replace: true });
        
      },
      onError: (error) => {
        console.log(error);
        toast.error("error");
      },
    });
  }
  return (
    <Dialog modal={true} open={open} onOpenChange={onClose}>
      <DialogContent>
        <Command>
          <CommandInput placeholder="Search repositories">
            <CommandList>
              <CommandEmpty>No result found.</CommandEmpty>
              <CommandGroup heading="Repositories">
                {repos.map((item) => (
                  <CommandItem
                    key={item._id}
                    value={item.name}
                    onSelect={() => handleRepositorySelect(item)}
                  >
                    {item.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </CommandInput>
        </Command>
      </DialogContent>
    </Dialog>
  );
};

export default Repositories;
