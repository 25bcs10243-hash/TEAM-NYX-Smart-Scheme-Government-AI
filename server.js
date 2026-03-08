const express = require("express");

const app = express();

app.use(express.static("public"));

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running at http://localhost:5000");
});