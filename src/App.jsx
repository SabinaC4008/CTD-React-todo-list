import './App.css';
import Logon from './features/Logon';
import TodosPage from './features/Todos/TodosPage';
import Header from './shared/Header';
import {useAuth} from './contexts/AuthContext';



function App() {
  const authorization = useAuth();
  return (
    <div>
      <Header/>
      {authorization.isAuthenticated ? 
      (<TodosPage />) : (<Logon />)}
    </div>
  );
}

export default App;