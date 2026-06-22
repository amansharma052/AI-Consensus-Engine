import express from "express";
import cors from "cors";

import runGraph from "../ai/graph.ai.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.get("/", async (_, res) => {
  const result = await runGraph(
    "Write code for factorial function in JavaScript"
  );

  res.json(result);
});

app.post("/invoke", async (req, res) => {
  const { input } = req.body;

  const result = await runGraph(input);

  res.status(200).json({
    success: true,
    message: "Graph executed successfully",
    result,
  });
});

export default app;