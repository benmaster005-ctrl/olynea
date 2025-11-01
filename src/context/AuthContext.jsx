import { createContext, useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [userName, setUserName] = useState('')

    return (
        <AuthContext.Provider value={{user, setUser, userName, setUserName}} >
            {children}
        </AuthContext.Provider> 
    )
}