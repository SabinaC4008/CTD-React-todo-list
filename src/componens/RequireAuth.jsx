import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from '../contexts/AuthContext';

export default function RequireAuth({children}) {
  const navigate = useNavigate(); 
  const location = useLocation(); 

  const sendRoute = location.pathname;
  console.log(sendRoute)
  const {isAuthenticated} = useAuth();

  useEffect(() => {
    if(!isAuthenticated){
      navigate('/login', {replace: true, state: sendRoute});
    }
  }, [isAuthenticated, navigate, sendRoute]);

  if(!isAuthenticated){
    return <><div>Loading...</div></>
  } else {
    return (children);
  }
}