import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">💰</span>
          <span className="logo-text">Finance Tracker</span>
        </div>
      </div>
      <div className="header-center">
        <h1 className="main-title">Smart Student Finance Tracker</h1>
      </div>
      <div className="header-right">
        <div className="user-greeting">
          <span>Hello, Kairu!</span>
          <div className="user-avatar">
            <span>👤</span>
            <span className="dropdown-arrow">▼</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
