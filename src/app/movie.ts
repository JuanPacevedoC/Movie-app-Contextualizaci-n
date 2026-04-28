import { Injectable } from '@angular/core';

export interface Movie {
  title: string;
  releaseDate: string;
  synopsis: string;
  genre: string;
  rating: number;
  duration: number;
  actors: string[];
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private movies: Movie[] = [
    {
      title: 'Spiderman Homecoming',
      releaseDate: '2017-07-07',
      synopsis: 'Peter Parker intenta equilibrar su vida como un estudiante de secundaria ordinario en la ciudad de Nueva York con su faceta de superhéroe Spider-Man.',
      genre: 'Acción, Aventura, Ciencia ficción',
      rating: 7.4,
      duration: 133,
      actors: ['Tom Holland', 'Michael Keaton', 'Robert Downey Jr.', 'Marisa Tomei', 'Jon Favreau', 'Zendaya', 'Jacob Batalon', 'Laura Harrier', 'Tony Revolori'],
        image: '/img/movies/_Spider-man_ homecoming_ (2017)_.jpg'
    },
    {
      title: 'Forrest Gump',
      releaseDate: '1994-07-06',
      synopsis: 'La historia de un hombre con un coeficiente intelectual bajo que presencia y fluye a través de los eventos más cruciales de la historia de los Estados Unidos.',
      genre: 'Drama, Romance',
      rating: 8.8,
      duration: 142,
      actors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise', 'Mykelti Williamson', 'Sally Field', 'Haley Joel Osment'],
      image: '/img/movies/_Forrest_gump_.jpg'
    },
    {
      title: 'La mascara',
      releaseDate: '1994-07-29',
      synopsis: 'Un tímido empleado bancario encuentra una máscara mágica que lo transforma en un pícaro y desinhibido personaje con poderes sobrenaturales.',
      genre: 'Comedia, Fantasía',
      rating: 6.9,
      duration: 101,
      actors: ['Jim Carrey', 'Cameron Diaz', 'Peter Riegert', 'Peter Greene', 'Amy Yasbeck', 'Richard Jeni', 'Orestes Matacena'],
      image: '/img/movies/_la_mascara_.jpg'
    },
    {
      title: 'F1 la película',
      releaseDate: '2025-06-27',
      synopsis: 'Un antiguo piloto de Fórmula 1 regresa a las pistas para competir nuevamente junto a un joven talento como compañeros de equipo.',
      genre: 'Acción, Drama, Deporte',
      rating: 8.5,
      duration: 155,
      actors: ['Brad Pitt', 'Damson Idris', 'Kerry Condon', 'Tobias Menzies', 'Javier Bardem', 'Lewis Hamilton', 'Sarah Niles', 'Kim Bodnia'],
      image: '/img/movies/F1 La Película (2025).jpg'
    },
    {
      title: 'Batman el caballero de la noche',
      releaseDate: '2008-07-18',
      synopsis: 'Batman se enfrenta al Joker, un criminal psicópata que busca sembrar el caos en Gotham City y poner a prueba la ética del Caballero Oscuro.',
      genre: 'Acción, Crimen, Drama',
      rating: 9.0,
      duration: 152,
      actors: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine', 'Maggie Gyllenhaal', 'Gary Oldman', 'Morgan Freeman', 'Cillian Murphy', 'Eric Roberts'],
      image: '/img/movies/The Dark Knight.jpg'
    },
    {
      title: 'star wars capitulo 1',
      releaseDate: '1999-05-19',
      synopsis: 'Dos caballeros Jedi descubren a un joven esclavo con una fuerza inusual mientras intentan resolver un conflicto comercial galáctico.',
      genre: 'Ciencia ficción, Acción, Aventura',
      rating: 6.5,
      duration: 136,
      actors: ['Liam Neeson', 'Ewan McGregor', 'Natalie Portman', 'Jake Lloyd', 'Ian McDiarmid', 'Anthony Daniels', 'Kenny Baker', 'Pernilla August', 'Frank Oz', 'Samuel L. Jackson'],
      image: '/img/movies/_star_wars_episodio_1.jpg'
    },
    {
      title: 'como entrenar a tu dragon 2',
      releaseDate: '2014-06-13',
      synopsis: 'Hipo y Desdentao descubren una cueva secreta llena de cientos de dragones salvajes y un misterioso jinete de dragones.',
      genre: 'Animación, Acción, Aventura',
      rating: 7.8,
      duration: 102,
      actors: ['Jay Baruchel', 'Cate Blanchett', 'Gerard Butler', 'Craig Ferguson', 'America Ferrera', 'Jonah Hill', 'Christopher Mintz-Plasse', 'T.J. Miller', 'Kristen Wiig', 'Djimon Hounsou', 'Kit Harington'],
      image: '/img/movies/How to Train Your Dragon 2 (2014).jpg'
    },
    {
      title: 'metegol',
      releaseDate: '2013-07-18',
      synopsis: 'Amadeo, un chico tímido, emprende una aventura inesperada cuando los jugadores de su querido futbolín cobran vida para ayudarlo.',
      genre: 'Animación, Aventura, Deporte',
      rating: 6.5,
      duration: 106,
      actors: ['David Masajnik', 'Fabián Gianola', 'Miguel Ángel Rodríguez', 'Horacio Fontova', 'Diego Ramos', 'Pablo Rago', 'Lucía Maciel', 'Axel Kuschevatzky'],
      image: '/img/movies/Metegol (2013).jpg'
    },
    {
      title: 'Cuestión de tiempo',
      releaseDate: '2013-09-04',
      synopsis: 'A la edad de 21 años, Tim descubre que puede viajar en el tiempo y cambiar lo que sucede en su propia vida para encontrar el amor.',
      genre: 'Romance, Fantasía, Drama',
      rating: 7.8,
      duration: 123,
      actors: ['Domhnall Gleeson', 'Rachel McAdams', 'Bill Nighy', 'Tom Hollander', 'Margot Robbie', 'Lindsay Duncan', 'Lydia Wilson', 'Richard Cordery', 'Vanessa Kirby'],
      image: '/img/movies/Una cuestión de tiempo_ - (FEBRER).jpg'
    },
    {
      title: 'spider-man no way home',
      releaseDate: '2021-12-17',
      synopsis: 'Tras revelarse su identidad, Peter Parker busca la ayuda del Doctor Strange, provocando que el multiverso se fracture y atraiga a villanos de otras realidades.',
      genre: 'Acción, Aventura, Ciencia ficción',
      rating: 8.2,
      duration: 148,
      actors: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch', 'Jacob Batalon', 'Jon Favreau', 'Jamie Foxx', 'Willem Dafoe', 'Alfred Molina', 'Benedict Wong', 'Marisa Tomei', 'Andrew Garfield', 'Tobey Maguire'],
      image: '/img/movies/Spider-Man_ No Way Home.jpg'
    },
    {
      title: 'Spider-Man: A través del Spider-Verso',
      releaseDate: '2023-06-02',
      synopsis: 'Miles Morales es catapultado a través del Multiverso, donde se encuentra con un equipo de Spider-People encargados de proteger su existencia.',
      genre: 'Animación, Acción, Aventura',
      rating: 8.6,
      duration: 140,
      actors: ['Shameik Moore', 'Hailee Steinfeld', 'Brian Tyree Henry', 'Luna Lauren Vélez', 'Jake Johnson', 'Jason Schwartzman', 'Issa Rae', 'Karan Soni', 'Daniel Kaluuya', 'Mahershali Ali', 'Oscar Isaac'],
      image: '/img/movies/_spiderman_atraves_del_spiderverso.jpg'
    },
    {
      title: 'your name',
      releaseDate: '2016-08-26',
      synopsis: 'Dos adolescentes que viven en lugares distintos de Japón comienzan a intercambiar sus cuerpos de manera intermitente y aleatoria.',
      genre: 'Animación, Drama, Fantasía, Romance',
      rating: 8.4,
      duration: 106,
      actors: ['Ryunosuke Kamiki', 'Mone Kamishiraishi', 'Ryo Narita', 'Aoi Yuki', 'Nobunaga Shimazaki', 'Kaito Ishikawa', 'Kanon Tani', 'Masami Nagasawa', 'Etsuko Ichihara'],
      image: '/img/movies/_your_name.jpg'
    }
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  getMovieByTitle(title: string): Movie | undefined {
    return this.movies.find(movie => movie.title === title);
  }
}
