import React from 'react';
import { Route, Switch } from 'react-router-dom';

import classes from './styles/app.module.css';
import styles from './styles/theme.module.css';
import { About } from './pages/About';
import { Home } from './pages/Home';
import { Nav } from './components/Nav';
import { useTheme } from './hooks/useTheme';

export const App = () => {
  const { isDark } = useTheme();

  return (
    <div className={`${isDark ? styles.dark : styles.light} ${classes.app}`}>
      <Nav />
      <Switch>
        <Route path="/about">
          <About />
        </Route>
        <Route path="/">
          <Home />
        </Route>
      </Switch>
    </div>
  );
};
