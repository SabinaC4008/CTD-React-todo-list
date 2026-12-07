import { useState } from "react";
import { useAuth } from '../contexts/AuthContext';

function Logon(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const {login} = useAuth();

  async function handleSumbit(event){
    event.preventDefault();
    setIsLoggingOn(true);
    try {
      console.log('Logon file enetered', email, password)
      const data = await login(email, password); 
      console.log('hi', data);
    } catch (error) {
      setAuthError(`Error: ${error.name} | ${error.message}`);
    } finally{
      setIsLoggingOn(false);
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }
  return(
    <form onSubmit={handleSumbit}>
      <div>{authError}</div>
      <label htmlFor="email">Email </label>
      <input 
        type="text"
        id="email"
        onChange={handleEmailChange}
        value={email}
        required
      />
        

      <label htmlFor="password">Password </label>
      <input 
        type="text"
        id="password"
        onChange={handlePasswordChange}
        value={password}
        required
      />

      <button type="sumbit" disabled={isLoggingOn}>{isLoggingOn ? ('Logging On'): ('Log In')}</button>
    </form>
  ); 

}
export default Logon;