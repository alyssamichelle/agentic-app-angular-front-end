import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { orderSupportFlow } from "./genkit";

const app = express();
const jsonParser = bodyParser.json();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get("/", (_req, res) => {
  res.send("Genkit with Express");
});

app.post("/orderFlow", jsonParser, async (req, res) => {
  try {
    const response = await orderSupportFlow(req.body.data);
    res.send(response);
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
