import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/themeSlice';

export const useTheme = () => {
  const dark = useSelector((s) => s.theme.dark);
  const dispatch = useDispatch();
  return { dark, toggle: () => dispatch(toggleTheme()) };
};
