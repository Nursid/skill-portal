require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const bodyParser = require('body-parser');
const route = require("./routes");

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({  
  extended: true
}));


// Routes section
const port = process.env.PORT || 6000;

app.get("/", (req, res) => {
  res.status(200).json({path: __dirname});
});
app.use("/api",route)


// Start the server
app.listen(port, () => {
  console.log(`Server started at port. ${port}`);
});