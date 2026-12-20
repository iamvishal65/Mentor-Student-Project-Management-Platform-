import Skeleton from "@/components/skeleton-loaders/skeleton";
import { useAuth } from "@/hooks/api/use-userData";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ()=>{
    const{authData,isLoading}=useAuth();
    const user = authData?.data;

    if(isLoading) {
        return <Skeleton/>;
    }
    return user ? <Outlet/> : <Navigate to="/" replace/>;

}

export default ProtectedRoutes;