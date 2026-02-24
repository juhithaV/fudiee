import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUp,loginAction } from "../service/AuthService";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const url = "";
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token") || "");
    const navigate = useNavigate();
    const { isLoading, setIsLoading } = useState(true);


    // useEffect(() => {
    // })

    const signup = async(data) => {
        try {
            const response = signUp(data);

            const res = response;
            if (res.data) {
                setUser(res.data.user);
                setToken(res.token);
                // localStorage.setItem("token", res.token);
                navigate("/login");
                return;
            }
            throw new Error(res.message);

        } catch (e) {
            console.error(e);
        }
    }

    const updateProfile = () => {

    }
    
    const loginAction = async (data) => {
        try {
            const response = loginAction(data);

            const res = response;
            if (res.data) {
                setUser(res.data.user);
                setToken(res.token);
                localStorage.setItem("token", res.token);
                navigate("/dashboard");
                return;
            }
            throw new Error(res.message);

        } catch (e) {
            console.error(e);
        }
    }

    const logout = () => {
        setUser(null);
        setToken("");
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <AuthContext.Provider value={{ user, loginAction, signup, logout, updateProfile, isLoading }}>
            { children }
        </AuthContext.Provider>
    );

}


export default AuthProvider;


export const useAuth = () => {
    return useContext(AuthContext);
}
