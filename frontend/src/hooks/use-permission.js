import { useEffect, useState } from "react";




const usePermissions=(user)=>{
    const [permissions,setPermissions]=useState([]);
    useEffect(()=>{
        if(user){
            const memeber=user.find(
                (userId)=>userId===user.id
            );
            if(memeber){
                setPermissions(memeber.role.permissions||[]);
            }
            
        }
    },[user,project])
    return permissions;
}

export default usePermissions;