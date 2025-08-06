import { createContext, useState } from "react";
import { useCookies } from "react-cookie";


export const Context = createContext()


export const GlobalContext = ({children}) => {
    return <Context.Provider value={{}}>{children}</Context.Provider>
}