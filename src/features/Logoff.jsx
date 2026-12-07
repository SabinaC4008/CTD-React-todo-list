import { useAuth } from '../contexts/AuthContext';

export default function Logon(){
  const {logout} = useAuth();
  
  return (<button onClick={logout}>Log Out</button>);
}