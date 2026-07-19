import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_HOSTNAME } from '../../api';
import { getApiErrorMessage } from '../../utils/apiError';
import { clearAuthToken, getAuthToken } from '../../utils/auth';
import styles from './Profile.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_TIMEOUT_MS = 10000;

const emptyProfile = {
  name: '',
  email: '',
  signupDate: ''
};

const Profile = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [requestError, setRequestError] = useState(false);
  const [formError, setFormError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [profile, setProfile] = useState(emptyProfile);
  const [draftName, setDraftName] = useState('');
  const [draftEmail, setDraftEmail] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await axios({
          method: 'GET',
          headers: {
            'auth-token': getAuthToken()
          },
          url: `${API_HOSTNAME}/api/profile`,
          timeout: REQUEST_TIMEOUT_MS
        });

        setProfile(response.data.user);
        setRequestError(false);
      } catch (error) {
        const status = error?.response?.status;

        if (status === 401 || status === 403) {
          clearAuthToken();
          navigate('/login', { replace: true });
          return;
        }

        setRequestError(true);
      } finally {
        setIsLoading(false);
      }
    };

    void loadProfile();
  }, [navigate]);

  const startEditing = () => {
    setDraftName(profile.name);
    setDraftEmail(profile.email);
    setFormError(null);
    setSuccessMessage(null);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftName(profile.name);
    setDraftEmail(profile.email);
    setFormError(null);
    setIsEditing(false);
  };

  const validate = () => {
    if (!draftName.trim() || !draftEmail.trim()) {
      return 'Name and email are required.';
    }

    if (draftName.trim().length < 6) {
      return 'Username must be at least 6 characters.';
    }

    if (!EMAIL_PATTERN.test(draftEmail.trim())) {
      return 'Please enter a valid email address.';
    }

    return null;
  };

  const handleUnauthorized = () => {
    clearAuthToken();
    navigate('/login', { replace: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    const validationError = validate();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios({
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': getAuthToken()
        },
        url: `${API_HOSTNAME}/api/profile`,
        data: {
          name: draftName.trim(),
          email: draftEmail.trim()
        },
        timeout: REQUEST_TIMEOUT_MS
      });

      setProfile(response.data.user);
      setIsEditing(false);
      setSuccessMessage(response.data.message || 'Profile updated successfully.');
    } catch (error) {
      const status = error?.response?.status;

      if (status === 401 || status === 403) {
        handleUnauthorized();
        return;
      }

      setFormError(getApiErrorMessage(error, 'Unable to update profile. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h3 className={styles.title}>Profile</h3>
        {!isLoading && !requestError && !isEditing ? (
          <button type="button" className={styles.secondaryButton} onClick={startEditing}>
            Edit Profile
          </button>
        ) : null}
      </div>

      {isLoading ? (
        <p className={styles.meta}>Loading profile…</p>
      ) : null}

      {requestError ? (
        <div role="alert" className={styles.error}>
          An error occurred while loading profile information. Please try again later.
        </div>
      ) : null}

      {successMessage && !isEditing ? (
        <div role="status" className={styles.success}>
          {successMessage}
        </div>
      ) : null}

      {!isLoading && !requestError && !isEditing ? (
        <ul className={styles.list}>
          <li className={styles.row}>
            <span className={styles.label}>Username</span>
            <span className={styles.value}>{profile.name}</span>
          </li>
          <li className={styles.row}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{profile.email}</span>
          </li>
          <li className={styles.row}>
            <span className={styles.label}>Signup Date</span>
            <span className={styles.value}>{profile.signupDate}</span>
          </li>
        </ul>
      ) : null}

      {!isLoading && !requestError && isEditing ? (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {formError ? (
            <div role="alert" className={styles.error}>
              {formError}
            </div>
          ) : null}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="profile-name">
              Username
            </label>
            <input
              id="profile-name"
              className={styles.input}
              type="text"
              name="name"
              autoComplete="username"
              value={draftName}
              disabled={isSubmitting}
              onChange={(event) => setDraftName(event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="profile-email">
              Email
            </label>
            <input
              id="profile-email"
              className={styles.input}
              type="email"
              name="email"
              autoComplete="email"
              value={draftEmail}
              disabled={isSubmitting}
              onChange={(event) => setDraftEmail(event.target.value)}
            />
          </div>

          <div className={styles.metaRow}>
            <span className={styles.label}>Signup Date</span>
            <span className={styles.metaValue}>{profile.signupDate}</span>
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.submit} disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : 'Save changes'}
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              disabled={isSubmitting}
              onClick={cancelEditing}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
};

export default Profile;
