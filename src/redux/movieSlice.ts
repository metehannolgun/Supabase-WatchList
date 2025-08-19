import { createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../supabaseClient";
import { createSlice } from "@reduxjs/toolkit";



export interface Movie {
    id: string;
    title: string;
    year: string;
}

interface MovieState {
    movies: Movie[];
    loading: boolean;
    error: string | null;
}

const initialState: MovieState = {
    movies: [],
    loading: false,
    error: null,
}
// Redux slice for managing movie state
// Fetching

export const fetchMovies = createAsyncThunk("movies/fetchMovies",async () => {
    const { data, error} = await supabase
        .from("movies")
        .select("*")
        if (error)
            throw new Error(error.message);
    return data as Movie[];
})
// Add
export const addMovie = createAsyncThunk("movies/add", async (movie:Omit<Movie, 'id'>) => {
    const { data, error } = await supabase
        .from("movies")
        .insert([movie])
        .select()
        if (error) {
            throw new Error(error.message);
        }
        return data?.[0] as Movie;
});
// Delete
export const deleteMovie = createAsyncThunk("movies/delete", async (id: string | number) => {
    const {error} = await supabase
    .from('movies')
    .delete()
    .eq('id', id);
    if (error) {
        throw new Error(error.message);
    }
});

const movieSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        // Handle fetchMovies actions
          .addCase(fetchMovies.pending, (state) => {
            state.loading = true;
          })
          .addCase(fetchMovies.fulfilled, ( state, action) => {
            state.loading = false;
            state.movies = action.payload;
          })
            .addCase(fetchMovies.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch movies";
            })
        // Handle addMovie actions
            .addCase(addMovie.fulfilled, (state, action) => {
                state.movies.push(action.payload);
                
            })
        // Handle deleteMovie actions
            .addCase(deleteMovie.fulfilled, (state, action) => {
                state.movies = state.movies.filter(movie => movie.id !== action.meta.arg);
            });
    },
});
export default movieSlice.reducer;