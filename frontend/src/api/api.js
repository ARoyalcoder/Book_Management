// simple fetch wrapper
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export async function fetchBooks() {
  const res = await fetch(`${BASE}/books`);
  if (!res.ok) throw new Error('Failed to fetch books');
  return res.json();
}

export async function createBook(data) {
  const res = await fetch(`${BASE}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    const err = await res.json();
    throw err;
  }
  return res.json();
}

export async function updateBook(id, data) {
  const res = await fetch(`${BASE}/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    const err = await res.json();
    throw err;
  }
  return res.json();
}

export async function deleteBookApi(id) {
  const res = await fetch(`${BASE}/books/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json();
    throw err;
  }
  return true;
}
