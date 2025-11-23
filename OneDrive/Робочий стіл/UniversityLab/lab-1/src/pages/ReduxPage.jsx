import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addBook } from '../redux/booksSlice';
import ReduxBookItem from '../components/ReduxBookItem';

const ReduxPage = () => {

  const books = useSelector((state) => state.books.list);
  const dispatch = useDispatch();

  
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [pages, setPages] = useState('');

  const handleAdd = () => {
    if (!title || !author) return alert('Введіть дані!');

    const newBook = {
      id: Date.now(),
      title,
      author,
      genre,
      pages
    };

    
    dispatch(addBook(newBook));

    
    setTitle('');
    setAuthor('');
    setGenre('');
    setPages('');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Redux Management</h2>

      {/* Компонент створення (Форма) */}
      <div style={{ background: '#e3f2fd', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>Додати книгу (Redux)</h4>
        <input placeholder="Назва" value={title} onChange={e => setTitle(e.target.value)} style={{margin: '5px'}} />
        <input placeholder="Автор" value={author} onChange={e => setAuthor(e.target.value)} style={{margin: '5px'}} />
        <input placeholder="Жанр" value={genre} onChange={e => setGenre(e.target.value)} style={{margin: '5px'}} />
        <input placeholder="Сторінки" type="number" value={pages} onChange={e => setPages(e.target.value)} style={{margin: '5px'}} />
        <br />
        <button onClick={handleAdd} style={{ marginTop: '10px', padding: '8px 15px' }}>Додати</button>
      </div>

      {/* Компонент відображення списку */}
      <div>
        {books.map(book => (
          <ReduxBookItem key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default ReduxPage;