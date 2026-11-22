'use client';

export { LogoutModal } from './components/LogoutModal';

export function clearUserSession() {
  if (typeof window === 'undefined') return;

  localStorage.removeItem('sliku_session_token');
  localStorage.removeItem('sliku_user');
  sessionStorage.clear();
  localStorage.setItem('sliku_logged_out', 'true');
}