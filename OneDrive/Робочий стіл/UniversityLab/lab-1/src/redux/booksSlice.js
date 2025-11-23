import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  list: [
    { id: 1, title: 'Кобзар', author: 'Т. Шевченко', genre: 'Поезія', pages: '115' }
  ]
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    
    addBook: (state, action) => {
      
      state.list.push(action.payload);
    },
    
    deleteBook: (state, action) => {
      
      state.list = state.list.filter(book => book.id !== action.payload);
    },
    
    editBook: (state, action) => {
      const { id, updatedData } = action.payload;
      const index = state.list.findIndex(book => book.id === id);
      if (index !== -1) {
        
        state.list[index] = { ...state.list[index], ...updatedData };
      }
    }
  }
});


export const { addBook, deleteBook, editBook } = booksSlice.actions;


export default booksSlice.reducer;