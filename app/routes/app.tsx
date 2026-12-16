
import type { LoaderFunctionArgs } from "react-router";

import {
  Outlet,
  useLoaderData,
} from "react-router";

import {
  AppProvider as ShopifyAppProvider,
} from "@shopify/shopify-app-react-router/react";

import { authenticate } from "../shopify.server";

export const loader = async ({
  request,
}: LoaderFunctionArgs) => {

  await authenticate.admin(request);

  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
  };

};

export default function App() {

  const { apiKey } = useLoaderData<typeof loader>();

  return (
    <ShopifyAppProvider embedded apiKey={apiKey}>
      <Outlet />
    </ShopifyAppProvider>
  );

}
