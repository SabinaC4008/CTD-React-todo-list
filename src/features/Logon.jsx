import { useState } from "react";

function Logon({onSetEmail, onSetToken}){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  async function handleSumbit(event){
    setIsLoggingOn(true);
    try {
      event.preventDefault(); 
      setIsLoggingOn(true);
      const response = await fetch('/api/users/logon', {
        method: 'POST', 
        header: {'Content-Type' : 'application/json'},
        credentials: 'include', 
        body: JSON.stringify({email, password})
        }); 

      if(response === 200){
        onSetEmail; 
        onSetToken; 
      }
      
      const data = await response.json(); 


      if(response.status === 200 && data.email && data.csrfToken){
        onSetEmail(data.email);
        onSetToken(data.csrfToken);
      } else {
        setAuthError(`Authentication failed: ${data.message}`); 
      }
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
      />
        

      <label htmlFor="passsword">Password </label>
      <input 
        type="text"
        id="password"
        onChange={handlePasswordChange}
        value={password}
      />

      <button type="sumbit" disabled={isLoggingOn}>{isLoggingOn ? ('Logging On'): ('Log In')}</button>
    </form>
  ); 

}
export default Logon;