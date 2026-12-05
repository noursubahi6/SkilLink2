
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getCompanyDashboard,
  addCompanyEmployee,
  removeCompanyEmployee,
} from "../../api/company/company";

export function useCompanyDashboard() {
  return useQuery({
    queryKey: ["company-dashboard"],
    queryFn: getCompanyDashboard,
    retry: 1,
    staleTime: 30000,
  });
}

export function useAddCompanyEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCompanyEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-dashboard"],
      });
    },
  });
}

export function useRemoveCompanyEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCompanyEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-dashboard"],
      });
    },
  });
}
