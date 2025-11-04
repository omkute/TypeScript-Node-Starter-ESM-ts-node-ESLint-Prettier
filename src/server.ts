import express from "express";

const app = express();

app.get("/", (_, res) => {
  res.send("Server running fine 🚀");
});

export default app;

