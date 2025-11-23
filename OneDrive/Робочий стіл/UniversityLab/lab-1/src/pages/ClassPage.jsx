import React, { Component } from 'react';
import BookItemClass from '../components/BookItemClass';

class ClassPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      books: [
        { id: 1, title: 'Тіні забутих предків', author: 'М. Коцюбинський', genre: 'Повість', pages: '80' }
      ],
      title: '',
      author: '',
      genre: '',
      pages: ''
    };
  }


  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  }

  handleAddBook = () => {
    const { title, author, genre, pages, books } = this.state;

    if (!title || !author) return alert('Введіть назву та автора!');

    const newBook = {
      id: Date.now(),
      title,
      author,
      genre,
      pages
    };

    this.setState({
      books: [...books, newBook],
      title: '',
      author: '',
      genre: '',
      pages: ''
    });
  }

  render() {
    const { books, title, author, genre, pages } = this.state;

    return (
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2>Класовий компонент</h2>

        {/* Форма */}
        <div style={{ background: '#e8f5e9', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
          <h4>Додати книгу (Class)</h4>
          <input 
            name="title"
            placeholder="Назва книги" 
            value={title} 
            onChange={this.handleInputChange} 
            style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
          />
          <input 
            name="author"
            placeholder="Автор" 
            value={author} 
            onChange={this.handleInputChange} 
            style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
          />
          <input 
            name="genre"
            placeholder="Жанр" 
            value={genre} 
            onChange={this.handleInputChange} 
            style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
          />
          <input 
            name="pages"
            type="number"
            placeholder="Кількість сторінок" 
            value={pages} 
            onChange={this.handleInputChange} 
            style={{ display: 'block', margin: '5px 0', padding: '5px', width: '90%' }}
          />
          <button onClick={this.handleAddBook} style={{ marginTop: '10px', padding: '8px 15px', cursor: 'pointer' }}>
            Додати
          </button>
        </div>

        {/* Список */}
        <div>
          {books.map(book => (
            <BookItemClass key={book.id} book={book} />
          ))}
        </div>
      </div>
    );
  }
}

export default ClassPage;