import React, { useState } from 'react';
import BookItem from '../components/BookItem';

const FunctionalPage = () => {
  const [books, setBooks] = useState([
    { id: 1, title: 'Кобзар', author: 'Т. Шевченко', genre: 'Поезія', pages: '115' }
  ]);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [pages, setPages] = useState('');

  const handleAddBook = () => {
    if (!title || !author) return alert('Введіть хоча б назву та автора!');

    const newBook = {
      id: Date.now(), 
      title,
      author,
      genre,
      pages
    };

    
    setBooks(prevBooks => [...prevBooks, newBook]);

    
    setTitle('');
    setAuthor('');
    setGenre('');
    setPages('');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Функціональний компонент (Books)</h2>

      {/* Блок створення елемента (Форма) */}
      <div style={{ background: '#eee', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>Додати нову книгу</h4>
        <input 
          placeholder="Назва книги" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
        />
        <input 
          placeholder="Автор" 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)} 
          style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
        />
        <input 
          placeholder="Жанр" 
          value={genre} 
          onChange={(e) => setGenre(e.target.value)} 
          style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
        />
        <input 
          placeholder="Кількість сторінок" 
          type="number"
          value={pages} 
          onChange={(e) => setPages(e.target.value)} 
          style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
        />
        <button onClick={handleAddBook} style={{ marginTop: '10px', padding: '8px 15px', cursor: 'pointer' }}>
          Додати книгу
        </button>
      </div>

      {/* Блок відображення елементів */}
      <div>
        {books.map(book => (
          <BookItem key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default FunctionalPage;