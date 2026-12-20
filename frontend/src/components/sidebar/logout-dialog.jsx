import { Loader } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { QueryClient, useMutation } from "@tanstack/react-query";
import { LogoutMutationFn } from "@/lib/api";
import { useNavigate } from "react-router-dom";

const LogoutDialog = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const { mutate, isPending } = useMutation({
    mutationFn: LogoutMutationFn,
    onSuccess: () => {
      QueryClient.resetQueries({
        queryKey: ["authUser"],
      });
      navigate("/");
      setIsOpen(false);
    },
    onError:(error)=>{
        toast.error(error);
    }
  });

  const handleLogout = () => {
    if (isPending) return;
    mutate();
  };
  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle> Are you sure wanna log out ?</DialogTitle>
            <DialogDescription>
              This will end your current session and you will need to log in
              again to access your account.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" onClick={setIsOpen(false)}>
              Cancel
            </Button>
            <Button disabled={isPending} type="button" onClick={handleLogout}>
              {isPending && <Loader className="animate-spin" />}
              Sign out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};


export default LogoutDialog;