import './App.css';
import Logon from './features/Logon';
import TodosPage from './pages/TodosPage';
import Header from './shared/Header';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';



function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route index element={<HomePage />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/todos" element={<TodosPage />}></Route> 
        <Route path="/about" element={<AboutPage />}></Route> 
        <Route path="/profile" element={<ProfilePage />}></Route> 
        <Route path="/notfound" element={<NotFoundPage />}></Route> 
        {
          //Currently just have this logged path to bypass authentication for now
        }
      </Routes>
    </div>
  );
}

export default App;