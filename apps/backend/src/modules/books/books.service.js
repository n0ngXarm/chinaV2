import { findBooks } from "./books.repository.js";

export function listBooks() {
  return findBooks();
}
