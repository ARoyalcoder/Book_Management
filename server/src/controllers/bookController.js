import prisma from '../prismaClient.js';

export async function getAllBooks(req, res, next) {
  try {
    const books = await prisma.book.findMany({
      orderBy: { created_at: 'desc' },
    });
    res.json(books);
  } catch (err) {
    next(err);
  }
}

export async function getBookById(req, res, next) {
  try {
    const { id } = req.params; // ✅ MongoDB uses string _id
    const book = await prisma.book.findUnique({ where: { id } });
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    next(err);
  }
}

export async function createBook(req, res, next) {
  try {
    const { title, author, genre, publication_year, price } = req.body;
    const newBook = await prisma.book.create({
      data: {
        title,
        author,
        genre,
        publication_year: parseInt(publication_year, 10),
        price: parseFloat(price),
      },
    });
    res.status(201).json(newBook);
  } catch (err) {
    next(err);
  }
}

export async function updateBook(req, res, next) {
  try {
    const { id } = req.params; // ✅ keep string
    const { title, author, genre, publication_year, price } = req.body;
    const updated = await prisma.book.update({
      where: { id },
      data: {
        title,
        author,
        genre,
        publication_year: parseInt(publication_year, 10),
        price: parseFloat(price),
      },
    });
    res.json(updated);
  } catch (err) {
    if (err.code === 'P2025')
      return res.status(404).json({ error: 'Book not found' });
    next(err);
  }
}

export async function deleteBook(req, res, next) {
  try {
    const { id } = req.params; // ✅ string
    await prisma.book.delete({ where: { id } });
    res.status(204).end();
  } catch (err) {
    if (err.code === 'P2025')
      return res.status(404).json({ error: 'Book not found' });
    next(err);
  }
}
