import express from "express";
import urlRouter from "./routes/urls.js";
import { destinations } from "./store.js";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));
app.use("/api/urls", urlRouter);

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/:code", (request, response) => {
  const destination = destinations.get(request.params.code);
  if (!destination) {
    return response.status(404).send("This short link could not be found.");
  }
  return response.redirect(destination);
});

app.listen(port, () => {
  console.log(`URL shortener API listening on http://localhost:${port}`);
});
