import { createContext, useContext, useState } from "react";

const AuthContext = createContext(); 

export function useAuth() {
  const context = useContext(AuthContext);
  console.log('Auth context:', context); // Remove this later
  if(!context){
    throw new Error('useAuth must be used within an AuthoProvider');
  }
  return context; 
}

export function AuthProvider({ children }) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  
  const login = async (userEmail, password) => {
    console.log('login entered')
    try{
      const options = {
        method: 'POST', 
        headers: {'Content-Type' : 'application/json'},
        credentials: 'include', 
        body: JSON.stringify({ email: userEmail, password})
      };
      console.log(userEmail, password);
      const response = await fetch('/api/users/logon', options);
      console.log('fetch 1')
      const data = await response.json();
      console.log(data)
      
      
      if (response.status === 200 && data.email && data.csrfToken) {
        setEmail(data.email);
        setToken(data.csrfToken);
        return { 
          success: true 
        };
      } else {
        return {
          success: false,
          error: `Authentication failed: ${data?.message}`
        };
      }
    } catch (error) {
      console.log('fetch 2')
      return { 
        success: false, 
        error: 'Network error during login'
      }
    }
  }

  const logout = async () => {
    try{
      if(!token){
        setEmail(''); 
        setToken(''); 
      }

      const options = {
        method: 'POST',
        credentials: 'include', 
        headers: {'Content-Type' : 'application/json', Authorization: `Bearer ${token}`}
      }

      const response = await fetch('/api/users/logoff', options)
  
      const data = await response.json();
      if (response.status === 200) {
        setEmail(''); 
        setToken(''); 
        return { 
          success: true 
        };
      } else {
        setEmail(''); 
        setToken(''); 
        return {
          success: false,
          error: `Logout failed: ${data?.message}`
        };
      }
    } catch (error) {
      return { 
        success: false, 
        error: 'Network error during logout'
      }
    }

  }
  // Context value object
  const value = {
    email,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}