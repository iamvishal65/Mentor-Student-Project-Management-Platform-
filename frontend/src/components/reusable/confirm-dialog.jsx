import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";


export const ConfirmDialog = ({
  isOpen,
  isLoading,
  onClose,
  onConfirm,
  title = "Confirm Action",
  description = "Are you sure you want to perform this action?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  children,
}) => {
  const handleClose = () => {
    if (isLoading) return;
    onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChanage={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children & <div className="py-4">{children}</div>}
        <DialogFooter>
          <Button varient="outline" onClose={handleClose}>
            {cancelText}
          </Button>
          <Button onClick={onConfirm} disabled={isLoading}>
            {isLoading&&<Loader className="w-4 h-4 animate-spin"/>}
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog> 
  )
}