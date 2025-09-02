const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const bookRoutes = require("./src/features/books/routes");
app.use("/api/books", bookRoutes);

app.listen(port, () => {
  console.log(`app running at http://localhost:${port}`);
});
