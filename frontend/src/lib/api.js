import axiosInstance from "./axios-api";

export const RegisterMutationFn=async(data)=>{
    await axiosInstance.post("/api/auth/user/register", data);
}
export const LoginMutationFn=async(data)=>{
    const response=await axiosInstance.post("/api/auth/user/login",data);
    return response.data;
}
