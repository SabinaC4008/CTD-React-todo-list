import { useState, useEffect } from "react";
import { useNavigate, useLocation} from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import loginArt from '../assets/water_lillies.png'
import DOMPurify from 'dompurify';
import errorLogo from '../assets/error-svgrepo-com.svg';



function LoginPage(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const {login, isAuthenticated} = useAuth();
  const navigate = useNavigate(); 
  const location = useLocation(); 
  const loginArtPurified = DOMPurify.sanitize(loginArt);
  const errorLogoIcon = DOMPurify.sanitize(errorLogo);

  const from = location.state || '/todos';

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
    <div className="h-full w-full p-2 xs:py-15 xs:px-10 sm:px-20 md:px-40 flex flex-col justify-center items-center lg:p-6 text-custom-dark-indigo ">
      <h1 className='text-center font-serif font-extrabold text-6xl sm:text-7xl text-black pb-5'>Login</h1>
      <form onSubmit={handleSumbit} className=" flex flex-col w-full lg:w-8/12 xl:w-1/2 md:my-10 bg-custom-yellow rounded-2xl border-custom-dark-indigo border-2 overflow-hidden shadow-custom-orange/25 shadow-2xl xs:flex-row ">
        <img src={loginArtPurified} alt="Login Art" className='w-full h-45 xs:w-40 xs:h-auto sm:w-5/12 md:w-6/12 object-cover'/>
        <div className="flex w-full h-full justify-center items-center text-lg">
          <div className="flex flex-col w-9/10 xs:w-7/10 md:w-6/10 h-full py-3 gap-3 sm:gap-7 sm:py-7 md:gap-12 md:py-10 items-center justify-center">
            {authError && <div className="mt-5 bg-red-700 border-2 py-1 px-5 rounded-2xl text-lg flex flex-row gap-2"><img src={errorLogoIcon} alt="Error Icon" className="w-4 h-4"/>{authError}</div>}

            <div className="flex flex-col w-full">
              <label htmlFor="email ">Email </label>
              <input 
                type="text"
                id="email"
                onChange={(event) => setEmail(event.target.value)}
                value={email}
                maxLength="40"
                required
                className="border border-custom-dark-indigo rounded-xl px-4 py-1"
              />
            </div>
              

            <div className="flex flex-col w-full">
              <label htmlFor="password">Password </label>
              <input 
                type="password"
                id="password"
                onChange={(event) => setPassword(event.target.value)}
                value={password}
                maxLength="40"
                required
                className="border border-custom-dark-indigo rounded-xl px-4 py-1"
              />
            </div>

            <div className="w-full flex justify-center px-2">
              <button 
                className="rounded-2xl bg-custom-teal px-4 sm:px-6 sm:py-1 border-2 border-black text-black hover:bg-custom-yellow disabled:bg-custom-teal/50" 
                type="sumbit" 
                disabled={isLoggingOn}>
                {isLoggingOn ? ('Logging On'): ('Log In')}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  ); 

}
export default LoginPage;