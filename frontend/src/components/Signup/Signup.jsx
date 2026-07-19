import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_HOSTNAME } from '../../api';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from '../../styles/AuthLayout.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_TIMEOUT_MS = 10000;

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmedPassword, setConfirmedPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    if (!username.trim() || !email.trim() || !password || !confirmedPassword) {
      return 'All fields are required.';
    }

    if (username.trim().length < 6) {
      return 'Username must be at least 6 characters.';
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      return 'Please enter a valid email address.';
    }

    if (password.length < 8) {
      return 'Password must be at least 8 characters.';
    }

    if (password !== confirmedPassword) {
      return 'Your passwords do not match. Please enter the same password in both fields.';
    }

    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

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
        url: `${API_HOSTNAME}/api/account/signup`,
        data: {
          name: username.trim(),
          email: email.trim(),
          password,
        },
        timeout: REQUEST_TIMEOUT_MS,
      });

      if (response.status === 200) {
        setUsername('');
        setEmail('');
        setPassword('');
        setConfirmedPassword('');
        setSuccess(
          'Congratulations, you have registered in our portal! You can now log in using the credentials from signup.'
        );
      } else {
        setError('An error occurred during signup. Please try again.');
      }
    } catch (err) {
      setError(getApiErrorMessage(err, 'An error occurred during signup. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.panel}>
        <h1 className={styles.title}>Welcome!</h1>

        {error ? (
          <div role="alert" className={styles.alertError}>
            {error}
          </div>
        ) : null}

        {success ? (
          <div role="status" className={styles.alertSuccess}>
            {success}{' '}
            <Link to="/login">Go to Login.</Link>
          </div>
        ) : null}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <input
              className={styles.input}
              placeholder="Username"
              type="text"
              name="username"
              autoComplete="username"
              value={username}
              disabled={isSubmitting}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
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
              autoComplete="new-password"
              value={password}
              disabled={isSubmitting}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <div className={styles.field}>
            <input
              className={styles.input}
              placeholder="Confirm Password"
              type="password"
              name="confirmedPassword"
              autoComplete="new-password"
              value={confirmedPassword}
              disabled={isSubmitting}
              onChange={(event) => setConfirmedPassword(event.target.value)}
            />
          </div>
          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? 'Signing up…' : 'Sign Up'}
          </button>
          <p className={styles.footer}>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
