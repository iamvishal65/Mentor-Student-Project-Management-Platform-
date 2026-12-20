import { getCurrentUserData } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";


export const useAuth = () => {
  return useQuery({
    queryKey: ["authUser"],
    queryFn: getCurrentUserData,
    retry:false
  });
};