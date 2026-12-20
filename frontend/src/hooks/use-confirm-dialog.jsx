import { parseAsBoolean, useQueryState } from "nuqs"

const useConfirmDialog = () => {
    const [isOpen, setIsOpen] = useQueryState("confirmDialogOpen",parseAsBoolean.withDefault(false));

    const[context, setContext] = useState(null);

    const onOpenDialog = (data) => {
        setContext(data);
        setIsOpen(true);
    }

    const onCloseDialog = () => {
        setContext(null);
        setIsOpen(false);
    }   

    return {
        isOpen,
        context,
        onOpenDialog,
        onCloseDialog,
    }
}

export default useConfirmDialog;