import React, { Component } from 'react';
import axios from 'axios';
import { API_HOSTNAME } from '../../api';
import styles from './Profile.module.css';

class Profile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      requestError: false,
      user: {
        name: '',
        email: '',
        signupDate: ''
      },
    };
  }

  componentDidMount() {
    this.getProfile();
  }

  async getProfile() {
    try {
      const authToken = localStorage.getItem('auth_token');

      const response = await axios({
        method: 'GET',
        headers: {
          'auth-token': authToken
        },
        url: `${API_HOSTNAME}/api/profile`,
      });

      this.setState({
        user: response.data.user,
        requestError: false
      });
    } catch (error) {
      this.setState({
        requestError: true
      });
    }
  }

  render() {
    const isRequestError = this.state.requestError;

    return (
      <div className={styles.page}>
        <h3 className={styles.title}>Profile</h3>

        {isRequestError ? (
          <div role="alert" className={styles.error}>
            An error occured while loading profile information. Please try again later.
          </div>
        ) : (
          <ul className={styles.list}>
            <li className={styles.row}>
              <span className={styles.label}>Username</span>
              <span className={styles.value}>{this.state.user.name}</span>
            </li>
            <li className={styles.row}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{this.state.user.email}</span>
            </li>
            <li className={styles.row}>
              <span className={styles.label}>Signup Date</span>
              <span className={styles.value}>{this.state.user.signupDate}</span>
            </li>
          </ul>
        )}
      </div>
    );
  }
}

export default Profile;
