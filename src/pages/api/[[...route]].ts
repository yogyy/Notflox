import { PageConfig } from "next";
import { getRequestListener } from "@hono/node-server";
import app from "@/lib/server/routes";

export const config: PageConfig = { api: { bodyParser: false } };

export default getRequestListener(app.fetch);
