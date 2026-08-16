import './App.css'
import Header from './components/header';
import Posts from './components/Posts';
import Footer from './components/Footer';
import {useState} from 'react';
import AuthRegForm from './components/AuthRegForm';

function App() {
  const [isDark, setIsDark] = useState(false); //состояние темной темы
  const [showAuth, setShowAuth] = useState(false); //состояние формы регистрации/входа

  // Функция переключения
  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };
  const toggleAuth = () => setShowAuth(prev => !prev);

  return(
    <div className={`app ${isDark ? 'dark-theme' : ''}`}>
      <Header toggleTheme={toggleTheme} isDark={isDark} toggleAuth={toggleAuth}></Header>
      <main className='main'>
        {showAuth ? <div className='auth-wrapper'><AuthRegForm /></div> : <Posts></Posts>}
      </main>
      <footer className='footer' id="about">
        <Footer></Footer>
      </footer>
    </div>);
}

export default App
