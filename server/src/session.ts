import { randomBytes } from "node:crypto";
import type { Request, Response } from "express";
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
    // na internet, o cookie só viaja por https
    secure: process.env.NODE_ENV === "production",
    maxAge: week,
  });
}

export function findSession(request: Request) {
  const token = request.cookies.session;

  if (!token) return undefined;

  return database
    .prepare("SELECT * FROM sessions WHERE token = ?")
    .get(String(token));
}
