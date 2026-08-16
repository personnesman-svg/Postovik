const Header = ({ toggleTheme,isDark,toggleAuth })=>{
    return(
        <header className='header'>
        <div className='container header-inner'>
          <h1 className='logo'>Postovik</h1>
          <nav className='nav'>
            <a href='/'>Home</a>
            <a onClick={()=>document.getElementsByClassName("search-input")[0].focus()}>Posts</a>
            <a href='#about'>About</a>
            <a onClick={toggleAuth}>Account</a>
          </nav>
          <button onClick={toggleTheme}>{isDark ? 'Light Mode' : 'Dark Mode'}</button>
        </div>
      </header>
    );
}
export default Header;