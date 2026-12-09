import { useState, useEffect } from "react";
import { useNavigate, useLocation} from 'react-router';
import { useAuth } from '../contexts/AuthContext';

function LoginPage(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const {login, isAuthenticated} = useAuth();
  const navigate = useNavigate(); 
  const location = useLocation(); 

  const from = location.state?.from?.pathname || '/todos'; 

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, {replace: true});
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSumbit(event){
    event.preventDefault();
    setIsLoggingOn(true);
    try {
      const data = await login(email, password); 
      if (data.success){
        //
      } else {
        throw new Error('Login Issue!')
      }
    } catch (error) {
      setAuthError(`Error: ${error.message}`);
    }
    setIsLoggingOn(false);
  }

  return(
    <form onSubmit={handleSumbit}>
      <div>{authError}</div>
      <label htmlFor="email">Email </label>
      <input 
        type="text"
        id="email"
        onChange={(event) => setEmail(event.target.value)}
        value={email}
        required
      />
        

      <label htmlFor="password">Password </label>
      <input 
        type="text"
        id="password"
        onChange={(event) => setPassword(event.target.value)}
        value={password}
        required
      />

      <button type="sumbit" disabled={isLoggingOn}>{isLoggingOn ? ('Logging On'): ('Log In')}</button>
    </form>
  ); 

}
export default LoginPage;