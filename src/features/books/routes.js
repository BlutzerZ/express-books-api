const express = require("express");
const router = express.Router();
const controller = require("./controller");

router.get("/", controller.GetAllBook);
router.post("/", controller.CreateBook);
router.get("/:id", controller.GetBookById);
router.put("/:id", controller.UpdateBookById);
router.delete("/:id", controller.deleteBookById);

module.exports = router;
