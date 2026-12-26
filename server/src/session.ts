import { randomBytes } from "node:crypto";
import type { Response } from "express";
import { database } from "./database.ts";
const week = 1000 * 60 * 60 * 24 * 7;

export function startSession(response: Response, userId: number) {
  const token = randomBytes(32).toString("hex");

  database
    .prepare("INSERT INTO sessions (token,user_id) VALUES (?,?)")
    .run(token, userId);

  response.cookie("session", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: week,
  });
}
