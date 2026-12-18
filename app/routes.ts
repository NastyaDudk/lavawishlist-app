
import {
  type RouteConfig,
  route,
  layout,
  index,
} from "@react-router/dev/routes";

export default [
  route("auth/*", "routes/auth.$.tsx"),

  // Shopify embedded application layout
  layout("routes/app.tsx", [
    // Main Home page
    index("routes/_index.tsx"),

    // Embedded app pages
    route("faq", "routes/faq.tsx"),
    route("docs", "routes/docs.tsx"),

    // Existing app routes
    route("app/dashboard", "routes/app.dashboard.tsx"),
    route("app/pricing", "routes/app.pricing.ts"),
  ]),

  // Public pages
  route("privacy-policy", "routes/privacy-policy.tsx"),

  // API
  route("api/wishlist", "routes/api.wishlist.ts"),

  // Webhooks
  route(
    "webhooks/app_subscriptions_update",
    "routes/webhooks.app_subscriptions_update.ts"
  ),
  route("webhooks/compliance", "routes/webhooks.compliance.tsx"),
  route("webhooks/app/uninstalled", "routes/webhooks.app.uninstalled.tsx"),
  route("webhooks/app/scopes_update", "routes/webhooks.app.scopes_update.tsx"),
  route("webhooks/customers/data_request", "routes/webhooks.customers.data_request.tsx"),
  route("webhooks/customers/redact", "routes/webhooks.customers.redact.tsx"),
  route("webhooks/shop/redact", "routes/webhooks.shop.redact.tsx"),

  // Robots
  route("robots.txt", "routes/robots[.]txt.ts"),
] satisfies RouteConfig;
