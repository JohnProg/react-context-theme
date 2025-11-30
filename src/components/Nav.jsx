import React from 'react';
import { Link } from 'react-router-dom';
import DarkModeToggle from './DarkModeToggle';
import classes from './../styles/nav.module.css';

export const Nav = () => {
  return (
    <nav className={classes.nav}>
      <ul className={classes.list}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
      <DarkModeToggle />
    </nav>
  );
};
