// server/src/routes/books.js
import express from 'express';
import {
  getAllBooks, getBookById, createBook, updateBook, deleteBook
} from '../controllers/bookController.js';
import { bookValidationRules, validate } from '../middleware/validateBook.js';

const router = express.Router();

router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.post('/', bookValidationRules, validate, createBook);
router.put('/:id', bookValidationRules, validate, updateBook);
router.delete('/:id', deleteBook);

export default router;
