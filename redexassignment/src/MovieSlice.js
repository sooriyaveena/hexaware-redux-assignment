import { createSlice } from "@reduxjs/toolkit";

const initialState =
  JSON.parse(localStorage.getItem("movies")) || {
    Pushpa: 50,
    Jawan: 40,
  };

const MovieSlice = createSlice({
  name: "movies",

  initialState,

  reducers: {
    
    addMovie: (state, action) => {
      const { name, tickets } = action.payload;
      state[name] = tickets;
    },

    
    removeMovie: (state, action) => {
      const movie = action.payload;
      delete state[movie];
    },

    
    bookMovie: (state, action) => {
      const movie = action.payload;

      if (state[movie] > 0) {
        state[movie] -= 1;
      }
    },

    
    cancelMovie: (state, action) => {
      const movie = action.payload;

      state[movie] += 1;
    },
  },
});

export const {
  addMovie,
  removeMovie,
  bookMovie,
  cancelMovie,
} = MovieSlice.actions;

export default MovieSlice.reducer;