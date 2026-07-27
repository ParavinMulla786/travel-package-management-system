const express = require("express");

const app = express();

const packageRoutes = require("./routes/packageRoutes");

app.use(express.json());

app.use("/packages", packageRoutes);

app.listen(7000, () => {
    console.log("Server running on port 7000");
});