import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService, Movie } from '../movie';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.scss',
})
export class MovieList implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  genres: string[] = [];
  searchQuery: string = '';
  chronoFilter: string = '';
  genreFilter: string = '';
  title: string = 'Peliculas Favoritas';

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit(): void {
    this.movies = this.movieService.getMovies();
    this.filteredMovies = [...this.movies];
    this.genres = [...new Set(this.movies.flatMap(movie => movie.genre.split(', ')))];
  }

  onSearch(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.movies];

    // Filtro de búsqueda
    if (this.searchQuery.trim()) {
      filtered = filtered.filter(movie => movie.title.toLowerCase().includes(this.searchQuery.toLowerCase()));
    }

    // Filtro de género
    if (this.genreFilter) {
      filtered = filtered.filter(movie => movie.genre.includes(this.genreFilter));
    }

    // Filtro cronológico
    if (this.chronoFilter === 'newest') {
      filtered.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
      this.title = 'Películas Más Nuevas';
    } else if (this.chronoFilter === 'oldest') {
      filtered.sort((a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime());
      this.title = 'Películas Más Antiguas';
    } else {
      this.title = this.genreFilter ? `Películas de ${this.genreFilter}` : 'Peliculas Favoritas';
    }

    this.filteredMovies = filtered;
  }

  sortByRating(): void {
    this.filteredMovies.sort((a, b) => b.rating - a.rating);
    this.title = 'Películas por Calificación (Mejor a Peor)';
  }

  sortByDuration(): void {
    this.filteredMovies.sort((a, b) => b.duration - a.duration);
    this.title = 'Películas por Duración (Más Larga a Más Corta)';
  }

  goToDetail(title: string): void {
    this.router.navigate(['/movie', title]);
  }
}
