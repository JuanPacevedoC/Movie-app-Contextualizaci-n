import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/movies', pathMatch: 'full' },
  { path: 'movies', loadComponent: () => import('./movie-list/movie-list').then(m => m.MovieList) },
  { path: 'movie/:title', loadComponent: () => import('./movie-detail/movie-detail').then(m => m.MovieDetail) },
];
