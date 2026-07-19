import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuthToken } from '../../utils/auth';
import styles from './Navbar.module.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuthToken();
    navigate('/login');
  };

  return (
    <header className={styles.bar}>
      <div className={styles.left}>
        <Link to="/" className={styles.brand}>
          Cloud Scaffold
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <Link to="/dashboard" className={styles.link}>
            Home
          </Link>
          <Link to="/profile" className={styles.link}>
            Profile
          </Link>
        </nav>
      </div>
      <button type="button" className={styles.logout} onClick={handleLogout}>
        Log Out
      </button>
    </header>
  );
};

export default Navbar;
