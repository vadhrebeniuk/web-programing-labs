import React from 'react';

const BookItem = ({ book, deleteBook }) => {
  

  console.log('Render BookItem:', book.title);

  const style = {
    border: '1px solid #ddd',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '5px',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={style}>
      <h3>📖 {book.title}</h3>
      <p><strong>Автор:</strong> {book.author}</p>
      <p><strong>Жанр:</strong> {book.genre}</p>
      <p><strong>Сторінок:</strong> {book.pages}</p>
    </div>
  );
};


export default React.memo(BookItem);