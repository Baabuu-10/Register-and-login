import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";

const UserContext = createContext();

export const UserProvider = ({children}) => {

     const [user, setUser] = useState(null);

     const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('expiretionTime')
        setUser(null)
     }

     useEffect(() => {
        const storedUser = localStorage.getItem("user")
        const expiretionTime = localStorage.getItem("expiretionTime")

        if(storedUser && expiretionTime) {
            const currentTime = new Date().getTime();

            if(currentTime < parseInt(expiretionTime)) {
                setUser(JSON.parse(storedUser))
            } else {
                logout()
            }
        }
     },[])

     const login = (userData, expiresIn) => {
        const expiretionTime = new Date().getTime() + expiresIn * 1000 // to convert milliseconds 

        localStorage.setItem('expiretionTime', expiretionTime.toString());
        localStorage.setItem('user', JSON.stringify(userData))

        setUser(userData)
     }


     return (
        <UserContext.Provider value={{user, setUser, login, logout}}>
            {children}
        </UserContext.Provider>
     )

}

export const useUser = () => {
    return useContext(UserContext)
}

export default UserContext;