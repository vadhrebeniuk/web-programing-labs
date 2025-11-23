import React, { PureComponent } from 'react';


class BookItemClass extends PureComponent {
  
  render() {
    const { book } = this.props;
    
    console.log('Render Class Book:', book.title);

    const style = {
      border: '1px solid #4CAF50', 
      padding: '10px',
      marginBottom: '10px',
      borderRadius: '5px',
      backgroundColor: '#f0fff0'
    };

    return (
      <div style={style}>
        <h3>📘 {book.title} (Клас)</h3>
        <p><strong>Автор:</strong> {book.author}</p>
        <p><strong>Жанр:</strong> {book.genre}</p>
        <p><strong>Сторінок:</strong> {book.pages}</p>
      </div>
    );
  }
}

export default BookItemClass;