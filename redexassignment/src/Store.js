import { configureStore } from "@reduxjs/toolkit";

import MovieSlice from "./MovieSlice";
import BookSlice from "./BookSlice";

export const Store = configureStore({
  reducer: {
    movies: MovieSlice,
    books: BookSlice,
  },
});

Store.subscribe(() => {

  localStorage.setItem(
    "movies",
    JSON.stringify(Store.getState().movies)
  );

  localStorage.setItem(
    "books",
    JSON.stringify(Store.getState().books)
  );

});