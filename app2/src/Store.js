import { configureStore } from "@reduxjs/toolkit";

import bookSlice from "./bookSlice";   
 
export const Store = configureStore({
 
    reducer: {

        books: bookSlice,

    }
 
});
 