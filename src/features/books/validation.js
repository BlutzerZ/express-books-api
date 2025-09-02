const { body } = require("express-validator");

exports.createBookRequest = [
  body("title").notEmpty().withMessage("title is required"),
  body("author").notEmpty().withMessage("author is required"),
];

exports.updateBookRequest = [
  body("title").notEmpty().withMessage("title is required"),
  body("author").notEmpty().withMessage("author is required"),
];
