import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProjectMutationFn } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { createProjectSchema } from "@/validator/project.validator";
import { Combobox, ComboboxInput } from "../ui/combobox";
import { Button } from "../ui/button";
import { Loader } from "lucide-react";

export default function CreateProjectForm({ onClose }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: createProjectMutationFn,
  });

  const projectStatuses = [
    { label: "In Progress", value: "in_progress" },
    { label: "Under Review", value: "review" },
    { label: "Revision Required", value: "revision_required" },
    { label: "Completed", value: "completed" },
  ];
  const form = useForm({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      projectName: "",
      description: "",
      deployLink: "",
      visibility: true,
      status: "in_progress",
    },
  });

  const onSubmit = (values) => {
    if (isPending) return;
    const payload = {
      ...values,
    };

    mutate(payload, {
      onSuccess: (data) => {
        const project = data.project;
        queryClient.invalidateQueries({ queryKey: ["allProjects"] });

        toast.success("project created successfully");
        navigate(`/prject/${project._id}`);
        setTimeout(() => onClose(), 500);
      },
      onError:(error)=>{
        toast.error(error.message);
      }
    });
  };
  return (
    <div className="w-full h-auto max-w-full">
      <div className="h-full">
        <div className="mb- pb-2 border-b">
          <h1 className="text-xl tracking-[-0.16px] dark:text=[#fcfdffef] font-semibold mb-1 text-center sm:text-left">
            Create Project
          </h1>
          <p className="text-muted-foreground text-sm leading-tight">
            Organize and manage tasks,resources and team collaboration
          </p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="mb-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="dark:text-[#000000d5] text-sm">
                      Project title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="E-cart"
                        className="!h-[48px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="dark:text-[#000000d5] text-sm">
                      Projects description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Projects description"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deployLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="dark:text-[#000000d5] text-sm">
                      Deployed-link
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://my-portfolio.vercel.app"
                        className="!h-[48px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="visibility"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="dark:text-[#000000d5] text-sm">
                      Visibility
                    </FormLabel>
                    <FormDescription>
                      Allow other students to discover your project.
                    </FormDescription>
                    <FormControl>
                      <Switch
                        checked={filed.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="dark:text-[#000000d5] text-sm">
                      Status
                    </FormLabel>
                    <FormDescription>
                      Allow others to see status your project.
                    </FormDescription>
                    <FormControl>
                      <Combobox
                        items={projectStatuses}
                        itemToStringValue={(item) => item.label}
                        value={field.value}
                        onValueChange={(item) => field.onChange(item.value)}
                      >
                        <ComboboxInput placeholder="Select a framework" />
                        <ComboboxContent>
                          <ComboboxEmpty>No items found.</ComboboxEmpty>
                          <ComboboxList>
                            {(projectStatus) => (
                              <ComboboxItem
                                key={projectStatus.value}
                                value={projectStatus}
                              >
                                {projectStatus.label}
                              </ComboboxItem>
                            )}
                          </ComboboxList>
                        </ComboboxContent>
                      </Combobox>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button
              disabled={isPending}
              className="flex place-self-end h-[40px] text-white font-semibold"
              type="submit"
            >
              {isPending && <Loader className="animate-spin" />}
              Create
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
