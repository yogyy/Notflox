import type { NextRequest } from "next/server";
import { getClientIp } from "request-ip";

export async function GET(request: NextRequest) {
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const ip = getClientIp({ headers });
  return Response.json({ ip });
}
