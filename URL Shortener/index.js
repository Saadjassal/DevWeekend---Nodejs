require("dotenv").config();
const express = require("express");
const urlRoute = require("./routes/url");
const URL = require("./models/url");
const { connectToMongoDB } = require("./connect");

const app = express();
const PORT = process.env.PORT;

connectToMongoDB(process.env.MONGODB_URL).then(() =>
  console.log("MongoDB connected"),
);
app.use(express.json());
app.use("/url", urlRoute);

app.get("/:shortId", async (req, res) => {
  const shortID = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId: shortID,
    },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
  );
  res.redirect(entry.redirectURL);
});

app.listen(PORT, () => console.log(`Server Start at PORT: ${PORT}`));
