import { getUserProjectFn } from "@/lib/api";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

 const useGetProjectsQuery = ({ pageNumber, pageSize, skip = false }) => {
  const query = useQuery({
    queryKey: ["allprojects", pageNumber, pageSize],
    queryFn: getUserProjectFn({ pageNumber, pageSize }),
    staleTime:infinity,
    placeholderData:skip?undefined:keepPreviousData
  });
  return query
};

export default useGetProjectsQuery
