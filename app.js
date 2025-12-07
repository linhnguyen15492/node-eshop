// Import Express and user routes, create an instance of Express
const express = require("express");
const PORT = process.env.PORT || 3000;
app = express();

// Start the server and log a message when it's running
app.listen(PORT, () => console.log("Server is running at port " + PORT));

app.get("/", (req, res) => {
  res.send("Hello World!");
});
