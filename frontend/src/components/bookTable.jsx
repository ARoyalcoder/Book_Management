import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BookTable({ books = [], loading, onEdit, onDelete }) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-white shadow rounded overflow-auto">
      <table className="min-w-full divide-y">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Title</th>
            <th className="px-4 py-2 text-left">Author</th>
            <th className="px-4 py-2 text-left">Genre</th>
            <th className="px-4 py-2 text-left">Pub Year</th>
            <th className="px-4 py-2 text-left">Age (yrs)</th>
            <th className="px-4 py-2 text-right">Price</th>
            <th className="px-4 py-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y">
          {loading ? (
            <tr>
              <td colSpan="8" className="p-4 text-center">Loading...</td>
            </tr>
          ) : books.length === 0 ? (
            <tr>
              <td colSpan="8" className="p-4 text-center">No books found</td>
            </tr>
          ) : (
            <AnimatePresence>
              {books.map(book => {
                const age = currentYear - Number(book.publication_year);
                return (
                  <motion.tr
                    key={book.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <td className="px-4 py-2">{book.b_id ?? book.id.slice(-6)}</td>
                    <td className="px-4 py-2">{book.title}</td>
                    <td className="px-4 py-2">{book.author}</td>
                    <td className="px-4 py-2">{book.genre}</td>
                    <td className="px-4 py-2">{book.publication_year}</td>
                    <td className="px-4 py-2">{age >= 0 ? age : '—'}</td>
                    <td className="px-4 py-2 text-right">₹{Number(book.price).toFixed(2)}</td>
                    <td className="px-4 py-2 text-center">
                      <button
                        onClick={() => onEdit(book)}
                        className="text-indigo-600 mr-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(book)}
                        className="text-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          )}
        </tbody>
      </table>
    </div>
  );
}
