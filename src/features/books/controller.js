const { validationResult } = require("express-validator");
const { createBookRequest, updateBookRequest } = require("./validation");
const connection = require("../../configs/db");

exports.GetAllBook = async (req, res) => {
  // query
  const books = await connection.many("SELECT * FROM books");
  console.log(books);
  return res.status(200).json({
    message: "Ini semua list buku",
    data: books,
  });
};

exports.GetBookById = async (req, res) => {
  const id = req.params.id;

  // query
  const query = "SELECT * FROM books WHERE id = $1";

  const book = await connection
    .one(query, [id])
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.log("ERROR:", error);
    });

  console.log(book);

  return res.status(200).json({
    message: `Ini buku dengan ${id}`,
    data: book,
  });
};

exports.CreateBook = [
  ...createBookRequest,
  async (req, res) => {
    console.log("Request body:", req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const messages = errors.array().map((err) => err.msg);
      return res.status(422).json({
        message: "Validation failed",
        errors: messages,
      });
    }

    const body = req.body;
    console.log(body);

    // query
    const query = `INSERT INTO books (title, author) VALUES ($1, $2) RETURNING *`;
    const book = await connection.one(query, [body.title, body.author]);

    return res.status(200).json({
      message: "Buku berhasil ditambahkan",
      data: book,
    });
  },
];

exports.UpdateBookById = [
  ...updateBookRequest,
  async (req, res) => {
    const id = req.params.id;
    console.log(id);

    // validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const messages = errors.array().map((err) => err.msg);
      return res.status(422).json({
        message: "Validation failed",
        errors: messages,
      });
    }

    // query
    query = "SELECT * FROM books WHERE id = $1";
    const book = await connection.one(query, [id]);

    const { title, author } = req.body;

    query =
      "UPDATE books SET title = $1, author = $2 WHERE id = $3 RETURNING *";
    const newBook = await connection.one(query, [
      title ?? book.title,
      author ?? book.author,
      id,
    ]);

    return res.status(200).json({
      message: `buku dengan id ${id} berhasil diupdate`,
      data: newBook,
    });
  },
];

exports.deleteBookById = async (req, res) => {
  const id = req.params.id;

  // query
  query = "DELETE FROM books WHERE id = $1";
  await connection.none(query, [id]);

  return res.status(200).json({
    message: `buku ${id} berhasil dihapus`,
  });
};
