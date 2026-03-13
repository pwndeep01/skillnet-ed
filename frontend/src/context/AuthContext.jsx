import { createContext, useEffect, useState } from "react";
import { getMe } from "../config/axios";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
      const fetchUser = async () => {
        try {
          const res = await getMe();
  
        //   console.log(res.data.user);
          setUser(res.data.user);
        //   console.log("user data",user);
        } catch (error) {
          console.log(error.response?.data);
        }
      };
      // console.log("user data 2", user);

  useEffect(() => {
    fetchUser();
  },[]);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
