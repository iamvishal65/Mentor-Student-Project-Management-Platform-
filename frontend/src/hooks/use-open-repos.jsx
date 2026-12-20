const useOpenRepositoriestDialog = () => {
  const [open, setOpen] = useQueryState(
    "open-repo",
    parseAsBoolean.withDefault(false),
  );

  const onOpen=()=>setOpen(true);
  const onClose=()=>setOpen(false);

  return{
    open,
    onClose,
    onOpen
  }
};

export default useOpenRepositoriestDialog
