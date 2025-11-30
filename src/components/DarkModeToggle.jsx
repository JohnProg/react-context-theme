import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../hooks/useTheme';
import styles from '../styles/theme.module.css';
import { MAIN_DARK_COLOR, MAIN_LIGHT_COLOR } from '../../contants';

export default function DarkModeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label="Toggle Dark Mode"
    >
      <FontAwesomeIcon
        icon={faSun}
        color={isDark ? MAIN_DARK_COLOR : MAIN_LIGHT_COLOR}
        size="lg"
      />
    </button>
  );
}
