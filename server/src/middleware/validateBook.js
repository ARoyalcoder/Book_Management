// server/src/middleware/validateBook.js
import { body, validationResult } from 'express-validator';

const currentYear = new Date().getFullYear();

export const bookValidationRules = [
  body('title')
    .trim()
    .isString()
    .notEmpty().withMessage('Title required'),

  body('author')
    .trim()
    .isString()
    .notEmpty().withMessage('Author required'),

  body('genre')
    .trim()
    .isString()
    .notEmpty().withMessage('Genre required'),

  body('publication_year')
    .isInt({ min: 0 }).withMessage('publication_year must be a positive integer')
    .custom((v) => v <= currentYear).withMessage(`publication_year cannot be in the future`),

  body('price')
    .isFloat({ min: 0 }).withMessage('price must be a non-negative number'),
];

export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}
