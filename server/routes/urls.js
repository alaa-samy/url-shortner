import { Router } from "express";
import { randomBytes } from "node:crypto";
import { destinations } from "../store.js";

const urlRouter = Router();

urlRouter.post("/", (request, response) => {
  const submittedUrl = request.body?.url;
  let destination;

  try {
    destination = new URL(submittedUrl);
  } catch {
    return response.status(400).json({
      message: "Enter a valid URL, including https:// or http://.",
    });
  }

  if (!["http:", "https:"].includes(destination.protocol)) {
    return response.status(400).json({
      message: "Only HTTP and HTTPS links can be shortened.",
    });
  }

  const code = randomBytes(4).toString("base64url");
  destinations.set(code, destination.toString());

  return response.status(201).json({
    code,
    originalUrl: destination.toString(),
    shortUrl: `${request.protocol}://${request.get("host")}/${code}`,
  });
});

export default urlRouter;
