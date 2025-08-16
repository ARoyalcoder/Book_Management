import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

export default function BookFormModal({ book, onClose, onCreate, onUpdate }) {
  const initial = {
    title: '',
    author: '',
    genre: '',
    publication_year: new Date().getFullYear(),
    price: 0,
  };
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title,
        author: book.author,
        genre: book.genre,
        publication_year: book.publication_year,
        price: book.price,
      });
    } else {
      setForm(initial);
    }
  }, [book]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Required';
    if (!form.author.trim()) errs.author = 'Required';
    if (!form.genre.trim()) errs.genre = 'Required';
    const py = Number(form.publication_year);
    if (!Number.isInteger(py) || py > new Date().getFullYear()) {
      errs.publication_year = 'Invalid year';
    }
    const p = parseFloat(form.price);
    if (isNaN(p) || p < 0) errs.price = 'Invalid price';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim(),
      publication_year: Number(form.publication_year),
      price: Number(form.price),
    };

    if (book) {
      await onUpdate(book.id, payload);
    } else {
      await onCreate(payload);
      setForm(initial); // reset form after creation
    }
  }

  return (
    <Overlay
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Modal
        as={motion.div}
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <input
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              className="input-field"
            />
            {errors.title && <div className="error">{errors.title}</div>}
          </div>

          <div className="field">
            <input
              name="author"
              placeholder="Author"
              value={form.author}
              onChange={handleChange}
              className="input-field"
            />
            {errors.author && <div className="error">{errors.author}</div>}
          </div>

          <div className="field">
            <input
              name="genre"
              placeholder="Genre"
              value={form.genre}
              onChange={handleChange}
              className="input-field"
            />
            {errors.genre && <div className="error">{errors.genre}</div>}
          </div>

          <div className="row">
            <div className="field">
              <input
                type="number"
                name="publication_year"
                placeholder="Publication Year"
                value={form.publication_year}
                onChange={handleChange}
                className="input-field"
              />
              {errors.publication_year && (
                <div className="error">{errors.publication_year}</div>
              )}
            </div>

            <div className="field">
              <input
                type="number"
                step="0.01"
                name="price"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
                className="input-field"
              />
              {errors.price && <div className="error">{errors.price}</div>}
            </div>
          </div>

          <div className="btn">
            <button type="button" className="button1" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button2">
              {book ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </Overlay>
  );
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
`;

const Modal = styled.div`
  background: #171717;
  border-radius: 25px;
  padding: 2em;
  width: 90%;
  max-width: 500px;
  color: white;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  transition: 0.4s ease-in-out;

  h2 {
    text-align: center;
    margin-bottom: 1.5em;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.3em;
    padding: 0.6em;
    border-radius: 20px;
    background: #222;
    box-shadow: inset 2px 5px 10px rgb(5,5,5);
  }

  .input-field {
    background: none;
    border: none;
    outline: none;
    color: #d3d3d3;
    padding: 0.4em;
  }

  .error {
    color: #f87171;
    font-size: 0.75em;
  }

  .row {
    display: flex;
    gap: 1em;
  }

  .btn {
    display: flex;
    justify-content: flex-end;
    gap: 1em;
    margin-top: 1.5em;
  }

  .button1 {
    padding: 0.5em 1.2em;
    border-radius: 8px;
    border: none;
    background: #333;
    color: #ddd;
    cursor: pointer;
    transition: 0.3s;
  }

  .button1:hover {
    background: #444;
  }

  .button2 {
    padding: 0.5em 1.2em;
    border-radius: 8px;
    border: none;
    background: #16a34a;
    color: white;
    cursor: pointer;
    transition: 0.3s;
  }

  .button2:hover {
    background: #15803d;
  }
`;
