const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static("public"));

app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Received data:", req.body);

  res.json({
    success: true,
    message: "Form submitted successfully!",
    data: { name, email, message },
  });
});

let server;
if (process.env.NODE_ENV !== 'test') {
  server = app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
  });
}

module.exports = { app, server };
