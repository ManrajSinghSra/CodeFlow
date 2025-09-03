import { createContext, useContext, useState } from "react";

const UserContext=createContext();


export const UserProvider=({children})=>{

    const[ user,setAuth]=useState(null)
    return(
    <UserContext.Provider value={{user,setAuth}}>
        {children}
    </UserContext.Provider>
    )
}

export const useUser=()=>{
    return useContext(UserContext);
}