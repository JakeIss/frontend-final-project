import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { validateNickname } from '../../utils/validators';
import styles from './ProfilePage.module.css';

function ProfileForm({ user, updateNickname }) {
  const [nickname, setNickname] = useState(user.nickname);
  const [feedback, setFeedback] = useState(null);
  const [touched, setTouched] = useState(false);
  const error = validateNickname(nickname);
  const changed = nickname.trim() !== user.nickname;

  function handleSubmit(event) {
    event.preventDefault();
    if (error || !changed) return;
    const result = updateNickname(nickname);
    if (result.ok) setNickname(nickname.trim());
    setFeedback(result.ok
      ? { ok: true, message: 'Profile updated.' }
      : { ok: false, message: result.error });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="profile-email">Email address</label>
        <input id="profile-email" type="email" value={user.email} readOnly />
        <p className={styles.hint}>Your account email cannot be changed here.</p>
      </div>
      <div className={styles.field}>
        <label htmlFor="profile-nickname">Nickname</label>
        <input
          id="profile-nickname"
          value={nickname}
          onChange={(event) => {
            setNickname(event.target.value);
            setTouched(true);
            setFeedback(null);
          }}
          onBlur={() => setTouched(true)}
          autoComplete="nickname"
          aria-invalid={Boolean(touched && error)}
          aria-describedby={touched && error ? 'profile-nickname-error' : undefined}
        />
        {touched && error && <p id="profile-nickname-error" className={styles.error}>{error}</p>}
      </div>
      {feedback && (
        <p role={feedback.ok ? 'status' : 'alert'} className={feedback.ok ? styles.success : styles.error}>
          {feedback.message}
        </p>
      )}
      <div className={styles.actions}>
        <button className={styles.primary} type="submit" disabled={Boolean(error) || !changed}>Save changes</button>
        <button className={styles.secondary} type="button" disabled={!changed && !feedback} onClick={() => {
          setNickname(user.nickname);
          setTouched(false);
          setFeedback(null);
        }}>Reset</button>
      </div>
    </form>
  );
}

function ProfilePage() {
  const { user, updateNickname, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <section className={styles.page} aria-labelledby="profile-title">
      <div className={styles.intro}>
        <h1 id="profile-title">My profile</h1>
        <p>Manage your SavePoint account and access your games.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="profile-account-title">
          <div className={styles.identity}>
            <span className={styles.avatar} aria-hidden="true">{user.nickname.slice(0, 2).toUpperCase()}</span>
            <div className={styles.identityText}>
              <h2 id="profile-account-title">{user.nickname}</h2>
              <p>{user.email}</p>
            </div>
          </div>
          <nav className={styles.links} aria-label="Account navigation">
            <Link to={ROUTES.LIBRARY}>My library <span aria-hidden="true">›</span></Link>
            <Link to={ROUTES.WISHLIST}>Wishlist <span aria-hidden="true">›</span></Link>
            <Link to={ROUTES.CART}>Shopping cart <span aria-hidden="true">›</span></Link>
          </nav>
          <button className={styles.logout} type="button" onClick={() => {
            logout();
            navigate(ROUTES.HOME, { replace: true });
          }}>Log out</button>
        </section>
        <section className={styles.card} aria-labelledby="profile-settings-title">
          <h2 id="profile-settings-title">Account settings</h2>
          <p className={styles.description}>Update the nickname shown on your account.</p>
          <ProfileForm key={user.email} user={user} updateNickname={updateNickname} />
        </section>
      </div>
    </section>
  );
}

export default ProfilePage;
