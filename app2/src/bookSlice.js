import { createSlice } from "@reduxjs/toolkit";

const bookSlice = createSlice({

  name: "books",

  initialState: {
    java: 100,
    dsa: 50,
    react:200
  },

  reducers: {

    addjava: (state) => {
      state.java += 1;
    },

    salejava: (state) => {
      state.java -= 1;
    },
    adddsa: (state) => {
      state.dsa += 1;
    },

    saledsa: (state) => {
      state.dsa -= 1;
    },

    addNjava: (state, action) => {
      state.java += Number(action.payload);
    },

    subReact:(state)=>{
        state.react-=1;
    },
    addReact:(state)=>{
        state.react+=1;
    },
    addNDsa: (state, action) => {
      state.dsa += Number(action.payload);
    },
    addNReact: (state, action) => {
      state.react += Number(action.payload);
    },
    subNReact: (state, action) => {
      state.react -= Number(action.payload);
    },
    subNJava: (state, action) => {
      state.java -= Number(action.payload);
    },
    subNDsa: (state, action) => {
      state.dsa -= Number(action.payload);
    }
  }

});

export const {
  addjava,
  salejava,
  addNjava,
  subReact,
  addReact,
  saledsa,
  adddsa,
  subNJava,
  addNDsa,subNDsa,addNReact,subNReact
} = bookSlice.actions;

export default bookSlice.reducer;