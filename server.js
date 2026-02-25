const express = require("express");
const cors = require("cors");

require("./config/db"); // DB connection

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/employees", employeeRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
