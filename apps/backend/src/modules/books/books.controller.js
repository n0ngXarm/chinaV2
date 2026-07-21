import { listBooks } from "./books.service.js";

export async function getBooks(_req, res, next) {
  try {
    res.json(await listBooks());
  } catch (error) {
    next(error);
  }
}
