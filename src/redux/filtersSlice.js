import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    name: "",
  },
  reducers: {
    changeFilter(state, action) {
      state.name = action.payload;
    },
  },
});

// Eylemi dışa aktarıyoruz
export const { changeFilter } = filtersSlice.actions;

// SEÇİCİ (Selector) - Ödevde istenen isimle
export const selectNameFilter = (state) => state.filters.name;

// HATAYI ÇÖZEN SATIR: İndirgeyiciyi (Reducer) isimlendirilmiş olarak dışa aktarıyoruz
export const filtersReducer = filtersSlice.reducer;