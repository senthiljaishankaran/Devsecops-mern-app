import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_HOSTNAME } from '../../api';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState(false);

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(false);

    try {
      const response = await axios({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        url: `${API_HOSTNAME}/api/account/login`,
        data: {
          email,
          password,
        },
      });

      const authToken = response.headers['auth-token'];

      if (response.status === 200 && authToken) {
        setEmail('');
        setPassword('');
        localStorage.setItem('auth_token', authToken);
        navigate('/dashboard');
      } else {
        setFormError(true);
      }
    } catch {
      setFormError(true);
    }
  };

  return (
    <div className="Login">
      <div className="uk-section uk-width-1-1 uk-section-muted uk-flex uk-flex-middle uk-animation-fade" data-uk-height-viewport>
        <div className="uk-container">
          <div className="uk-grid-margin uk-grid uk-grid-stack" data-uk-grid>
            <div className="uk-margin uk-width-large uk-margin-auto uk-card uk-card-default uk-card-body uk-box-shadow-large">
              <h3 className="uk-card-title uk-text-center">
                Welcome back!
              </h3>

              {formError ? (
                <div data-uk-alert className="uk-alert-warning">
                  <span className="uk-icon uk-margin-small-right" data-uk-icon="icon: warning"></span>
                  Your email or password is invalid. Please try again using valid credentials.
                </div>
              ) : null}

              <form onSubmit={handleSubmit}>
                <div className="uk-margin">
                  <div className="uk-inline uk-width-1-1">
                    <span
                      className="uk-form-icon"
                      uk-icon="icon: mail">
                    </span>
                    <input
                      className="uk-input uk-form-large"
                      placeholder="Email"
                      type="email"
                      name="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)} />
                  </div>
                </div>
                <div className="uk-margin">
                  <div className="uk-inline uk-width-1-1">
                    <span
                      className="uk-form-icon"
                      uk-icon="icon: lock">
                    </span>
                    <input
                      className="uk-input uk-form-large"
                      placeholder="Password"
                      type="password"
                      name="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)} />
                  </div>
                </div>
                <div className="uk-margin">
                  <button className="uk-button uk-button-primary uk-button-large uk-width-1-1">
                    Login
                  </button>
                </div>
                <div className="uk-text-small uk-text-center">
                  <span style={{ marginRight: '5px' }}>Not registered?</span>
                  <Link to="/signup">Create an account!</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
