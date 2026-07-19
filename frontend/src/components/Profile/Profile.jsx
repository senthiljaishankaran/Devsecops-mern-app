import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_HOSTNAME } from '../../api';
import { clearAuthToken, getAuthToken } from '../../utils/auth';
import styles from './Profile.module.css';

const Profile = () => {
  const navigate = useNavigate();
  const [requestError, setRequestError] = useState(false);
  const [user, setUser] = useState({
    name: '',
    email: '',
    signupDate: ''
  });

  useEffect(() => {
    const getProfile = async () => {
      try {
        const authToken = getAuthToken();

        const response = await axios({
          method: 'GET',
          headers: {
            'auth-token': authToken
          },
          url: `${API_HOSTNAME}/api/profile`,
          timeout: 10000
        });

        setUser(response.data.user);
        setRequestError(false);
      } catch (error) {
        const status = error?.response?.status;

        if (status === 401 || status === 403) {
          clearAuthToken();
          navigate('/login', { replace: true });
          return;
        }

        setRequestError(true);
      }
    };

    void getProfile();
  }, [navigate]);

  return (
    <div className={styles.page}>
      <h3 className={styles.title}>Profile</h3>

      {requestError ? (
        <div role="alert" className={styles.error}>
          An error occurred while loading profile information. Please try again later.
        </div>
      ) : (
        <ul className={styles.list}>
          <li className={styles.row}>
            <span className={styles.label}>Username</span>
            <span className={styles.value}>{user.name}</span>
          </li>
          <li className={styles.row}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{user.email}</span>
          </li>
          <li className={styles.row}>
            <span className={styles.label}>Signup Date</span>
            <span className={styles.value}>{user.signupDate}</span>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Profile;
