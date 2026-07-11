import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const storedUser = localStorage.getItem("user");

    let initialUser = null;

    try {
        initialUser = storedUser ? JSON.parse(storedUser) : null;
    } catch (err) {
        console.log("Invalid user in localStorage");
        localStorage.removeItem("user");
    }

    const [user, setUser] = useState(initialUser);

    const login = (userData, token) => {
        console.log("Saving user:", userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", token);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);