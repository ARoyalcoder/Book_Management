import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ConfirmModal({ title, message, onCancel, onConfirm }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white w-80 rounded-lg p-6 flex flex-col items-center gap-4 shadow-lg"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg font-bold text-gray-800 text-center">{title}</h3>
          <p className="text-gray-600 text-sm text-center">{message}</p>
          <div className="flex gap-4 mt-3">
            <button
              onClick={onCancel}
              className="w-24 h-9 bg-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="w-24 h-9 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition"
            >
              Delete
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
