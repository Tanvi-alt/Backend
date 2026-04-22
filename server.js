const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/predict", async (req, res) => {
  try {
    const { text } = req.body;

    const response = await axios.post(
      "https://mlservices-3yhg.onrender.com/predict",
      { text }
    );
    console.log(response.data)
    res.json(response.data);

  } catch (error) {
    res.status(500).json({ error: "Prediction failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});