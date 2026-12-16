import './App.css';

import TodosPage from './pages/TodosPage';
import Header from './shared/Header';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import RequireAuth from './componens/RequireAuth';



function App() {
  return (
    <div className='text-xl bg-custom-orange w-full h-full min-h-screen font-mono'>
      <Header/>
      <Routes>
        <Route index element={<HomePage />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/about" element={<AboutPage />}></Route> 
        <Route path="/todos" element={<RequireAuth><TodosPage /></RequireAuth>}></Route> 
        <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>}></Route> 
        <Route path="/*" element={<NotFoundPage />}></Route> 
      </Routes>
    </div>
  );
}

export default App;