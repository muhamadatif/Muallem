import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE = "admin";
export const ADMIN_SESSION_MS = 8 * 60 * 60 * 1000;

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export const isAdminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);

const sign = (expires: string) =>
  createHmac("sha256", process.env.ADMIN_SECRET ?? "").update(expires).digest("hex");

export const createAdminToken = () => {
  const expires = String(Date.now() + ADMIN_SESSION_MS);
  return `${expires}.${sign(expires)}`;
};

export const isAdminToken = (token?: string | null) => {
  if (!token || !isAdminConfigured()) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return safeEqual(signature, sign(expires));
};

export const checkAdminPassword = (input: unknown) => {
  if (typeof input !== "string" || !process.env.ADMIN_PASSWORD) return false;
  return safeEqual(input, process.env.ADMIN_PASSWORD);
};

export const requireAdminApi = (req: Request) => {
  const header = req.headers.get("cookie") ?? "";
  const token = header.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`))?.[1];
  if (isAdminToken(token)) return null;
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
};
