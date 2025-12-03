import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Movie {
  id?: number;
  title: string;
  year: number;
  image?: string;
  genre: string;
  rating: number;
  description: string;
  duration: number;
}

export const moviesApi = createApi({
  reducerPath: 'moviesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5174/' }),
  tagTypes: ['Movies'],
  endpoints: (builder) => ({
    getMovies: builder.query<Movie[], void>({
      query: () => 'movies',
      providesTags: ['Movies'],
    }),
    addMovie: builder.mutation<Movie, Omit<Movie, 'id'>>({
      query: (newMovie) => ({
        url: 'movies',
        method: 'POST',
        body: newMovie,
      }),
      invalidatesTags: ['Movies'],
    }),
    updateMovie: builder.mutation<Movie, Movie>({
      query: ({ id, ...updatedMovie }) => ({
        url: `movies/${id}`,
        method: 'PUT',
        body: updatedMovie,
      }),
      invalidatesTags: ['Movies'],
    }),
    deleteMovie: builder.mutation<void, number>({
      query: (id) => ({
        url: `movies/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Movies'],
    }),
  }),
});

export const {
  useGetMoviesQuery,
  useAddMovieMutation,
  useUpdateMovieMutation,
  useDeleteMovieMutation,
} = moviesApi;
