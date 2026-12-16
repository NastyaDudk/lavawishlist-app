
import type { ActionFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  const { shop, topic } = await authenticate.webhook(request);

  if (topic !== "APP_UNINSTALLED") {
    return new Response("Unexpected webhook topic", { status: 400 });
  }

  if (!shop) {
    return new Response("Missing shop", { status: 400 });
  }

  await prisma.session.deleteMany({
    where: { shop },
  });

  console.log(`Sessions deleted after app uninstall: ${shop}`);

  return new Response("OK", { status: 200 });
};
