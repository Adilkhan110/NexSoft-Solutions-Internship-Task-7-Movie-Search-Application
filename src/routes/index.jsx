import React, { lazy } from 'react';

// Lazy load pages for code splitting optimization
export const Home = lazy(() => import('../pages/Home/Home'));
export const MovieDetails = lazy(() => import('../pages/MovieDetails/MovieDetails'));
export const Favorites = lazy(() => import('../pages/Favorites/Favorites'));
export const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

export const routes = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/movie/:id',
    element: <MovieDetails />,
  },
  {
    path: '/favorites',
    element: <Favorites />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];
