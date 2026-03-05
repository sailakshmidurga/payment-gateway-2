import express from "express";

const app = express();
app.use(express.json());

app.post("/webhook", (req, res) => {

  console.log(" Webhook Received:");
  console.log(req.body);

  res.sendStatus(200);
});

app.listen(9000, () =>
  console.log(" Merchant listening on port 9000")
);