import React, { Component } from 'react';
import styles from './Dashboard.module.css';

class Dashboard extends Component {
  render() {
    return (
      <div className={styles.page}>
        <h3 className={styles.title}>Dashboard</h3>
        <div className={styles.info}>
          You are logged in! This is an example Dashboard page. You can logout by clicking the
          button in the top-right or view your profile information under &quot;Profile&quot;
          option in the navbar.
        </div>
      </div>
    );
  }
}

export default Dashboard;
