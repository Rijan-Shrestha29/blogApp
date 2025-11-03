const express = require("express");
const config = require("./src/configs/config");
const db = require("./src/configs/db")

const app = express();
app.use(express.json());

const port = config.PORT;

db.connect();

const authRoutes = require("./src/routes/authRoutes");
app.use("/api/auth/v1",authRoutes);
const postRoutes = require("./src/routes/postRoutes");
app.use("/api/post/v1",postRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
