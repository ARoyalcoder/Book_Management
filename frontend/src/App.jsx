import React, { useEffect, useState } from 'react';
import { fetchBooks, createBook, updateBook, deleteBookApi } from './api/api';
import BookFormModal from './components/BookFormModal';
import ConfirmModal from './components/ConfirmModal';
import { Toaster, toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchBooks();
      setBooks(data);
    } catch (e) {
      toast.error('Failed to load books');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  async function onCreate(formData) {
    try {
      const newBook = await createBook(formData);
      setBooks(prev => [newBook, ...prev]);
      setShowForm(false);
      toast.success('Book added');
    } catch (err) {
      toast.error(err?.errors?.[0]?.msg || err?.error || 'Create failed');
    }
  }

  async function onUpdate(id, formData) {
    try {
      const updated = await updateBook(id, formData);
      setBooks(prev => prev.map(b => (b.id === updated.id ? updated : b)));
      setEditing(null);
      setShowForm(false);
      toast.success('Book updated');
    } catch (err) {
      toast.error(err?.errors?.[0]?.msg || err?.error || 'Update failed');
    }
  }

  async function onDelete(id) {
    try {
      await deleteBookApi(id);
      setBooks(prev => prev.filter(b => b.id !== id));
      setDeleteTarget(null);
      toast.success('Book deleted');
    } catch (err) {
      toast.error('Delete failed');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-300 p-6">
      <Toaster position="top-right" />

      <header className="max-w-7xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-3">📚 Book Management</h1>
        <p className="text-gray-600 text-lg">Easily manage your collection with a modern interface</p>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
          <motion.button
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300"
            onClick={() => { setShowForm(true); setEditing(null); }}
            whileTap={{ scale: 0.95 }}
          >
            Add New Book
          </motion.button>
          <div className="text-gray-700 font-medium">{loading ? 'Loading books...' : `Total Books: ${books.length}`}</div>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {loading ? (
            <div className="col-span-full text-center py-12 text-gray-500 font-medium">Loading...</div>
          ) : books.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500 font-medium">No books found</div>
          ) : (
            books.map(book => (
              <motion.div
                key={book.id}
                className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl hover:scale-105 transition-transform cursor-pointer flex flex-col justify-between"
                whileHover={{ scale: 1.03 }}
              >
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{book.title}</h2>
                  <p className="text-gray-600 mt-1">{book.author}</p>
                  <p className="text-gray-500 mt-1 italic">{book.genre}</p>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <div className="text-gray-700 text-sm">
                    {new Date().getFullYear() - Number(book.publication_year)} yrs | {book.publication_year}
                  </div>
                  <div className="text-green-600 font-semibold">₹{Number(book.price).toFixed(2)}</div>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <motion.button
                    className="px-3 py-1 bg-indigo-500 text-white rounded-lg text-sm font-medium hover:bg-indigo-600"
                    onClick={() => { setEditing(book); setShowForm(true); }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Edit
                  </motion.button>
                  <motion.button
                    className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600"
                    onClick={() => setDeleteTarget(book)}
                    whileTap={{ scale: 0.95 }}
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </main>

      {/* Book Form Modal */}
      <AnimatePresence>
        {showForm && (
          <BookFormModal
            book={editing}
            onClose={() => { setShowForm(false); setEditing(null); }}
            onCreate={onCreate}
            onUpdate={onUpdate}
          />
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <ConfirmModal
            title="Delete Book"
            message={`Are you sure you want to delete "${deleteTarget.title}"?`}
            onCancel={() => setDeleteTarget(null)}
            onConfirm={() => onDelete(deleteTarget.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
