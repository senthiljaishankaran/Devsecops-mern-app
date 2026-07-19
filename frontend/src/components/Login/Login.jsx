import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_HOSTNAME } from '../../api';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from '../../styles/AuthLayout.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_TIMEOUT_MS = 10000;

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const authToken = localStorage.getItem('auth_token');
      if (authToken) {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
    }
  }, [navigate]);

  const validate = () => {
    if (!email.trim() || !password) {
      return 'Email and password are required.';
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      return 'Please enter a valid email address.';
    }

    if (password.length < 6) {
      return 'Password must be at least 6 characters.';
    }

    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        url: `${API_HOSTNAME}/api/account/login`,
        data: {
          email: email.trim(),
          password,
        },
        timeout: REQUEST_TIMEOUT_MS,
      });

      const authToken = response.headers['auth-token'];

      if (response.status === 200 && authToken) {
        setEmail('');
        setPassword('');
        localStorage.setItem('auth_token', authToken);
        navigate('/dashboard');
      } else {
        setError('Unable to log in. Please try again.');
      }
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to log in. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.panel}>
        <h1 className={styles.title}>Welcome back!</h1>

        {error ? (
          <div role="alert" className={styles.alertError}>
            {error}
          </div>
        ) : null}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <input
              className={styles.input}
              placeholder="Email"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              disabled={isSubmitting}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className={styles.field}>
            <input
              className={styles.input}
              placeholder="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              disabled={isSubmitting}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? 'Logging in…' : 'Login'}
          </button>
          <p className={styles.footer}>
            Not registered? <Link to="/signup">Create an account!</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
