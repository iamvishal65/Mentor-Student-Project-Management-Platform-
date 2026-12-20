import axiosInstance from "./axios-api";

export const RegisterMutationFn=async(data)=>{
    await axiosInstance.post("/api/auth/user/register", data);
}
export const LoginMutationFn=async(data)=>{
    const response=await axiosInstance.post("/api/auth/user/login",data);
    return response.data;
}

export const LogoutMutationFn=async()=>{
    await axiosInstance.get("/api/auth/user/logout");
}
export const getCurrentUserData=async()=>{
    const response=await axiosInstance.get(`/api/user/getCurrentUserData`);
    return response.data;
}
     
          /*Project*/
export const deleteProjectMutationFn=async({projectId})=>{
    const res=await axiosInstance.delete(`/api/project/${projectId}/delete`);
        return res.data;
}

export const createProjectMutationFn=async({values})=>{
    const res=await axiosInstance.create(`/api/project/${values}/create`);
    return res.data;
}

export const getUserProjectFn=async()=>{
    const res=await axiosInstance.get(`/api/project/getProjects`);
    return res.data;
}

   /*Github*/
   
export const fetchRepositeriesFn=async()=>{
    const res = await axiosInstance.get("/api/auth/github/repos");
    return res.data;i
}



