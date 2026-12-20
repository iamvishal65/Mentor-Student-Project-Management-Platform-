import { useAuth } from "@/hooks/api/use-userData";
import usePermissions from "@/hooks/use-permission";
import { createContext, useContext } from "react";

const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
  const {
    data: authData,
    isLoading,
    isError: authError,
    isFetching,
    refetch: refetchAuth,
  } = useAuth();

  const user = authData?.user;

  const permissions = usePermissions(user);

  const hasPermission = (permission) => {
    return permissions.includes(permission);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        permissions,
        hasPermission,
        isLoading,
        authError,
        isFetching,
        refetchAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useCurrentUserContext must be used within a AuthProvider");
  }
  return context;
};