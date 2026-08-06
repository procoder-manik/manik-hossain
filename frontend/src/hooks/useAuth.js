import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadProfile } from '../store/authSlice';

/**
 * Returns { user, token, status, isAuthenticated, isAdmin, isEditor }.
 * On mount, if a token exists it attempts to hydrate the profile.
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, status, error } = useSelector((s) => s.auth);

  useEffect(() => {
    if (token && status === 'idle') dispatch(loadProfile());
  }, [token, status, dispatch]);

  return {
    user,
    token,
    status,
    isAuthenticated: status === 'authenticated',
    isAdmin: user?.role === 'admin',
    isEditor: user?.role === 'editor' || user?.role === 'admin',
    canEdit: user?.role === 'admin' || user?.role === 'editor',
    error,
  };
};
