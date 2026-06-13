import axios from 'axios';

// API Configuration
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Create Axios Client
const apiClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Mock Database of Movies for transparent fallback when API Key is missing
const MOCK_GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 878, name: 'Science Fiction' },
  { id: 53, name: 'Thriller' },
];

const MOCK_MOVIES = [
  {
    id: 101,
    title: 'Interstellar Odyssey',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    overview: 'A team of explorers travel beyond this galaxy in an attempt to discover whether mankind has a future among the stars. Facing space-time dilation, uncharted planets, and the limits of human endurance, they strive to save humanity before time runs out.',
    release_date: '2014-11-07',
    vote_average: 8.6,
    vote_count: 15420,
    runtime: 169,
    original_language: 'en',
    budget: 165000000,
    revenue: 677000000,
    genres: [
      { id: 878, name: 'Science Fiction' },
      { id: 18, name: 'Drama' },
      { id: 12, name: 'Adventure' }
    ],
    genre_ids: [878, 18, 12],
    poster_path: 'https://d.player.one/en/full/70272/interstellar-theaters-now.jpg?w=1600&h=900&q=88&f=b22e51912ce9aa024db9786e4a7974e0',
    backdrop_path: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 1, name: 'Paramount Pictures', logo_path: null, origin_country: 'US' },
      { id: 2, name: 'Warner Bros. Pictures', logo_path: null, origin_country: 'US' }
    ],
    videos: {
      results: [{ key: 'zSWdZVtXT7U', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 1, name: 'Matthew McConaughey', character: 'Cooper', profile_path: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' },
        { id: 2, name: 'Anne Hathaway', character: 'Brand', profile_path: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop' },
        { id: 3, name: 'Jessica Chastain', character: 'Murph', profile_path: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 102,
    title: 'The Dark Shadow',
    tagline: 'Justice has a dark side.',
    overview: 'When a corrupt mastermind threatens the stability of the city, a vigilante billionaire must step out of the shadows. He faces a psychological game of chess, putting his ideals and physical limits to the ultimate test.',
    release_date: '2008-07-18',
    vote_average: 9.0,
    vote_count: 22100,
    runtime: 152,
    original_language: 'en',
    budget: 185000000,
    revenue: 1006000000,
    genres: [
      { id: 28, name: 'Action' },
      { id: 80, name: 'Crime' },
      { id: 53, name: 'Thriller' }
    ],
    genre_ids: [28, 80, 53],
    poster_path: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 2, name: 'Warner Bros. Pictures', logo_path: null, origin_country: 'US' }
    ],
    videos: {
      results: [{ key: 'LDG9bisJEaI', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 4, name: 'Christian Bale', character: 'Bruce Wayne / Vigilante', profile_path: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop' },
        { id: 5, name: 'Heath Ledger', character: 'Joker', profile_path: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 103,
    title: 'Cyberpunk 2099',
    tagline: 'Reality is only a simulator.',
    overview: 'In a neon-drenched metropolis controlled by megacorporations, a cybernetic mercenary searches for a unique implant that holds the key to immortality. Along the way, they must navigate street gangs, corporate agents, and AI constructs.',
    release_date: '2023-10-12',
    vote_average: 7.9,
    vote_count: 4210,
    runtime: 128,
    original_language: 'en',
    budget: 120000000,
    revenue: 340000000,
    genres: [
      { id: 878, name: 'Science Fiction' },
      { id: 28, name: 'Action' }
    ],
    genre_ids: [878, 28],
    poster_path: 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 3, name: 'CD PROJEKT RED', logo_path: null, origin_country: 'PL' }
    ],
    videos: {
      results: [{ key: '8X2kIfS6fb8', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 6, name: 'Keanu Reeves', character: 'Johnny Silver', profile_path: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 104,
    title: 'Chronicles of the Kingdom',
    tagline: 'One crown to rule the realms.',
    overview: 'An epic fantasy story of war, honor, and magic where three separate kingdoms compete for a legendary throne. A young farmer discovers they have royal ancestry, placing them in the center of the conflict.',
    release_date: '2022-04-15',
    vote_average: 8.3,
    vote_count: 5120,
    runtime: 145,
    original_language: 'en',
    budget: 200000000,
    revenue: 950000000,
    genres: [
      { id: 14, name: 'Fantasy' },
      { id: 12, name: 'Adventure' },
      { id: 18, name: 'Drama' }
    ],
    genre_ids: [14, 12, 18],
    poster_path: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 4, name: 'New Line Cinema', logo_path: null, origin_country: 'US' }
    ],
    videos: {
      results: [{ key: 'V75dMMIW2B4', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 7, name: 'Viggo Mortensen', character: 'Aragorn', profile_path: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 105,
    title: 'Spirited Away: Retrospective',
    tagline: 'Enter a world beyond imagination.',
    overview: 'A high-fidelity restoration of a young girl who wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts. She must work in a magical bathhouse to find a way to free her parents.',
    release_date: '2001-07-20',
    vote_average: 8.9,
    vote_count: 12400,
    runtime: 125,
    original_language: 'ja',
    budget: 19000000,
    revenue: 395000000,
    genres: [
      { id: 16, name: 'Animation' },
      { id: 14, name: 'Fantasy' },
      { id: 12, name: 'Adventure' }
    ],
    genre_ids: [16, 14, 12],
    poster_path: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 5, name: 'Studio Ghibli', logo_path: null, origin_country: 'JP' }
    ],
    videos: {
      results: [{ key: 'ByXuk9QqQkk', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 8, name: 'Rumi Hiiragi', character: 'Chihiro (voice)', profile_path: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 106,
    title: 'Infinite Loop',
    tagline: 'Every choice has already been made.',
    overview: 'A brilliant programmer becomes trapped in a repeating time loop controlled by a corrupted AI system. Every iteration lasts exactly twelve minutes, and they must find the glitch before their memories are wiped forever.',
    release_date: '2024-03-01',
    vote_average: 7.2,
    vote_count: 850,
    runtime: 98,
    original_language: 'en',
    budget: 15000000,
    revenue: 42000000,
    genres: [
      { id: 878, name: 'Science Fiction' },
      { id: 53, name: 'Thriller' }
    ],
    genre_ids: [878, 53],
    poster_path: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 6, name: 'Indie Pictures', logo_path: null, origin_country: 'UK' }
    ],
    videos: {
      results: [{ key: 'd3A3-D-lSFI', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 9, name: 'Riz Ahmed', character: 'Kamil', profile_path: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 107,
    title: 'Laugh Out Loud',
    tagline: 'The ultimate wedding disaster.',
    overview: 'Two competing wedding planners are accidentally booked for the same event on a remote tropical island. Everything that can go wrong does, sparking hilarious competition, romance, and absolute chaos.',
    release_date: '2023-06-25',
    vote_average: 6.8,
    vote_count: 1200,
    runtime: 110,
    original_language: 'en',
    budget: 25000000,
    revenue: 68000000,
    genres: [
      { id: 35, name: 'Comedy' }
    ],
    genre_ids: [35],
    poster_path: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 7, name: 'Universal Pictures', logo_path: null, origin_country: 'US' }
    ],
    videos: {
      results: [{ key: 'X1bZss5hR10', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 10, name: 'Ryan Reynolds', character: 'Mark', profile_path: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop' },
        { id: 11, name: 'Emma Stone', character: 'Chloe', profile_path: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  },
  {
    id: 108,
    title: 'Shadow of the Syndicate',
    tagline: 'Trust no one. Fear everyone.',
    overview: 'An undercover detective infiltrates a powerful international crime cartel. As he rises up the ranks, the line between his real identity and his undercover persona becomes dangerously blurred.',
    release_date: '2021-11-12',
    vote_average: 8.1,
    vote_count: 3400,
    runtime: 136,
    original_language: 'en',
    budget: 70000000,
    revenue: 180000000,
    genres: [
      { id: 80, name: 'Crime' },
      { id: 28, name: 'Action' },
      { id: 53, name: 'Thriller' }
    ],
    genre_ids: [80, 28, 53],
    poster_path: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?q=80&w=600&auto=format&fit=crop',
    backdrop_path: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
    production_companies: [
      { id: 8, name: 'Columbia Pictures', logo_path: null, origin_country: 'US' }
    ],
    videos: {
      results: [{ key: 'Kyk8V39V650', site: 'YouTube', type: 'Trailer' }]
    },
    credits: {
      cast: [
        { id: 12, name: 'Idris Elba', character: 'Detective Stone', profile_path: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop' }
      ]
    }
  }
];

// Helper to filter and sort movies locally
const mockRequest = (endpoint, params = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let data = null;
      const { page = 1, query = '', with_genres = '', sort_by = 'popularity.desc', primary_release_year = '', ['vote_average.gte']: minRating = 0 } = params;

      if (endpoint === '/genre/movie/list') {
        resolve({ data: { genres: MOCK_GENRES } });
        return;
      }

      if (endpoint.startsWith('/movie/')) {
        const idStr = endpoint.split('/')[2];
        const id = parseInt(idStr, 10);
        
        if (endpoint.endsWith('/credits')) {
          const movie = MOCK_MOVIES.find(m => m.id === id) || MOCK_MOVIES[0];
          resolve({ data: { cast: movie.credits.cast } });
          return;
        }

        if (endpoint.endsWith('/similar')) {
          const movie = MOCK_MOVIES.find(m => m.id === id) || MOCK_MOVIES[0];
          const similar = MOCK_MOVIES.filter(m => m.id !== id && m.genre_ids.some(gid => movie.genre_ids.includes(gid)));
          resolve({ data: { results: similar.length ? similar : MOCK_MOVIES.slice(0, 3), page: 1, total_pages: 1 } });
          return;
        }

        if (endpoint.endsWith('/videos')) {
          const movie = MOCK_MOVIES.find(m => m.id === id) || MOCK_MOVIES[0];
          resolve({ data: { results: movie.videos.results } });
          return;
        }

        const movie = MOCK_MOVIES.find(m => m.id === id);
        if (movie) {
          resolve({ data: movie });
        } else {
          resolve({ status: 404, data: { message: 'Movie not found' } });
        }
        return;
      }

      // Default: Discover / Search
      let list = [...MOCK_MOVIES];

      // Filtering by Search Query
      if (query) {
        list = list.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
      }

      // Filtering by Genre
      if (with_genres) {
        const genresArr = with_genres.split(',').map(Number);
        list = list.filter(m => m.genre_ids.some(gId => genresArr.includes(gId)));
      }

      // Filtering by Year
      if (primary_release_year) {
        list = list.filter(m => m.release_date.startsWith(primary_release_year));
      }

      // Filtering by Rating
      if (minRating) {
        list = list.filter(m => m.vote_average >= parseFloat(minRating));
      }

      // Sorting
      if (sort_by === 'popularity.desc' || sort_by === 'vote_count.desc') {
        list.sort((a, b) => b.vote_count - a.vote_count);
      } else if (sort_by === 'vote_average.desc') {
        list.sort((a, b) => b.vote_average - a.vote_average);
      } else if (sort_by === 'primary_release_date.desc' || sort_by === 'release_date.desc') {
        list.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
      } else if (sort_by === 'primary_release_date.asc' || sort_by === 'release_date.asc') {
        list.sort((a, b) => new Date(a.release_date) - new Date(b.release_date));
      } else if (sort_by === 'title.asc') {
        list.sort((a, b) => a.title.localeCompare(b.title));
      }

      // Pagination Mocking
      const itemsPerPage = 8;
      const totalPages = Math.ceil(list.length / itemsPerPage) || 1;
      const paginatedList = list.slice((page - 1) * itemsPerPage, page * itemsPerPage);

      resolve({
        data: {
          results: paginatedList,
          page: parseInt(page, 10),
          total_pages: totalPages,
          total_results: list.length,
        }
      });
    }, 400); // simulate API roundtrip network delay
  });
};

// API Services
export const movieApi = {
  // Check if API key exists and is valid
  isMock: !TMDB_API_KEY,

  getTrending: async (page = 1) => {
    if (movieApi.isMock) {
      return mockRequest('/trending', { page });
    }
    return apiClient.get('/trending/movie/day', { params: { page } });
  },

  getPopular: async (page = 1) => {
    if (movieApi.isMock) {
      return mockRequest('/popular', { page, sort_by: 'popularity.desc' });
    }
    return apiClient.get('/movie/popular', { params: { page } });
  },

  getTopRated: async (page = 1) => {
    if (movieApi.isMock) {
      return mockRequest('/top_rated', { page, sort_by: 'vote_average.desc' });
    }
    return apiClient.get('/movie/top_rated', { params: { page } });
  },

  searchMovies: async (query, page = 1) => {
    if (movieApi.isMock) {
      return mockRequest('/search', { query, page });
    }
    return apiClient.get('/search/movie', { params: { query, page } });
  },

  discoverMovies: async (filters = {}, page = 1) => {
    if (movieApi.isMock) {
      return mockRequest('/discover', { ...filters, page });
    }
    const params = {
      page,
      with_genres: filters.with_genres || undefined,
      primary_release_year: filters.primary_release_year || undefined,
      'vote_average.gte': filters.minRating || undefined,
      sort_by: filters.sort_by || 'popularity.desc',
    };
    return apiClient.get('/discover/movie', { params });
  },

  getDetails: async (id) => {
    if (movieApi.isMock) {
      return mockRequest(`/movie/${id}`);
    }
    return apiClient.get(`/movie/${id}`);
  },

  getCredits: async (id) => {
    if (movieApi.isMock) {
      return mockRequest(`/movie/${id}/credits`);
    }
    return apiClient.get(`/movie/${id}/credits`);
  },

  getSimilar: async (id) => {
    if (movieApi.isMock) {
      return mockRequest(`/movie/${id}/similar`);
    }
    return apiClient.get(`/movie/${id}/similar`);
  },

  getVideos: async (id) => {
    if (movieApi.isMock) {
      return mockRequest(`/movie/${id}/videos`);
    }
    return apiClient.get(`/movie/${id}/videos`);
  },

  getGenres: async () => {
    if (movieApi.isMock) {
      return mockRequest('/genre/movie/list');
    }
    return apiClient.get('/genre/movie/list');
  },

  // Helper function to return proper image URL
  getImageUrl: (path, size = 'w500') => {
    if (!path) return 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop';
    if (path.startsWith('http')) return path; // Using fallback unsplash image
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },
};
