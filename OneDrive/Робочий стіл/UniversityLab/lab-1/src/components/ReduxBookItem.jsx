import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteBook, editBook } from '../redux/booksSlice';

const ReduxBookItem = ({ book }) => {
  const dispatch = useDispatch();
  
  const [isEditing, setIsEditing] = useState(false);

  const [editTitle, setEditTitle] = useState(book.title);
  const [editAuthor, setEditAuthor] = useState(book.author);
  const [editGenre, setEditGenre] = useState(book.genre);
  const [editPages, setEditPages] = useState(book.pages);

  console.log('Render Redux Item:', book.title);

  const handleSave = () => {
    dispatch(editBook({
      id: book.id,
      updatedData: {
        title: editTitle,
        author: editAuthor,
        genre: editGenre,
        pages: editPages
      }
    }));
    setIsEditing(false);
  };

  const style = {
    border: '1px solid #2196F3', 
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '5px',
    backgroundColor: '#e3f2fd'
  };


  if (isEditing) {
    return (
      <div style={style}>
        <input value={editTitle} onChange={e => setEditTitle(e.target.value)} placeholder="Назва" style={{marginBottom: 5, display: 'block'}}/>
        <input value={editAuthor} onChange={e => setEditAuthor(e.target.value)} placeholder="Автор" style={{marginBottom: 5, display: 'block'}}/>
        <input value={editGenre} onChange={e => setEditGenre(e.target.value)} placeholder="Жанр" style={{marginBottom: 5, display: 'block'}}/>
        <input value={editPages} onChange={e => setEditPages(e.target.value)} placeholder="Сторінки" style={{marginBottom: 5, display: 'block'}}/>
        <button onClick={handleSave} style={{marginRight: 5, background: 'green', color: 'white'}}>Зберегти</button>
        <button onClick={() => setIsEditing(false)}>Скасувати</button>
      </div>
    );
  }


  return (
    <div style={style}>
      <h3>📚 {book.title}</h3>
      <p>Автор: {book.author}</p>
      <p>Жанр: {book.genre}</p>
      <p>Сторінок: {book.pages}</p>
      
      <button 
        onClick={() => setIsEditing(true)} 
        style={{marginRight: '10px', cursor: 'pointer'}}
      >
        Редагувати
      </button>
      
      <button 
        onClick={() => dispatch(deleteBook(book.id))} 
        style={{background: '#ff4444', color: 'white', cursor: 'pointer', border: 'none', padding: '5px 10px'}}
      >
        Видалити
      </button>
    </div>
  );
};

export default React.memo(ReduxBookItem);