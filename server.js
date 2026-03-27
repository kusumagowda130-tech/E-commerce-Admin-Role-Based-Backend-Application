const express = require("express");
const app = express();
const env = require("dotenv");
env.config();
const PORT = process.env.PORT;
const connection = require("./config/db");
connection();
app.use(express.json());
const userrouter = require("./routes/userRouter");
const productRoutes = require("./routes/productRoutes");
app.use("/api", userrouter);
app.use("/api", productRoutes);

app.listen(PORT, () => {
  console.log(`server running on port:${PORT}`);
});
