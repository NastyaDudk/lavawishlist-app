
import type { ActionFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  const { shop, topic } = await authenticate.webhook(request);

  if (topic !== "SHOP_REDACT") {
    return new Response("Unexpected webhook topic", {
      status: 400,
    });
  }

  if (!shop) {
    return new Response("Missing shop", {
      status: 400,
    });
  }

  await prisma.$transaction([
    prisma.wishlistItem.deleteMany({
      where: { shop },
    }),
    prisma.shopStats.deleteMany({
      where: { shop },
    }),
    prisma.session.deleteMany({
      where: { shop },
    }),
  ]);

  console.log(`Shop data deleted for: ${shop}`);

  return new Response("OK", { status: 200 });
};
