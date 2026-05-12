import { createSlice } from "@reduxjs/toolkit";

const initialState =
  JSON.parse(localStorage.getItem("books")) || {
     java: 100,
    dsa: 50,
  };

const BookSlice = createSlice({

  name: "books",

  initialState,

  reducers: {

    addBook: (state, action) => {
      const { name, qty } = action.payload;
      state[name] = qty;
    },

    removebook: (state, action) => {
      const book = action.payload;
      delete state[book];
    },

    buybook:(state,action)=>{
        const book=action.payload;
        if(state[book]>0)
            state[book]=state[book]-1;
    },

    returnbook:(state,action)=>{
        const book=action.payload;
        state[book]=state[book]+1;
    }
  }

});

export const {
    addBook,removebook,buybook,returnbook
  
} = BookSlice.actions;

export default BookSlice.reducer;