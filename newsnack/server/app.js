const express = require("express");
const snackRouters = require("./routes/snackRoutes");
require("dotenv").config();

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use("/api/snack", snackRouters);

app.listen(3000, () => {
  console.log("http://localhost:3000 is running...");
});
