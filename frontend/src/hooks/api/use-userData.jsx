import { useQuery } from "@tanstack/react-query";

export const useUserData = () => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getUserData,
    retry:false
  });
};