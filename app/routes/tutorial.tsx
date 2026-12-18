
import {
  Page,
  Card,
  Text,
  BlockStack,
  List,
  Badge,
} from "@shopify/polaris";

import FooterNav from "../components/FooterNav";
import type { LoaderFunctionArgs } from "@remix-run/node";
import { authenticate } from "../shopify.server";

export async function loader({ request }: LoaderFunctionArgs) {
  await authenticate.admin(request);
  return null;
}

export default function Tutorial() {
  return (
    <>
      <Page title="Setup Tutorial">
        <BlockStack gap="500">
          <Card>
            <BlockStack gap="400">
              <div className="tutorial-heading">
                <Text as="h2" variant="headingLg">
                  Setup in under 1 minute 🎬
                </Text>

                <Badge tone="attention">No Coding</Badge>
              </div>

              <div className="video-box">
                <img
                  src="/images/setup.gif"
                  alt="Lava Favorites setup tutorial"
                />
              </div>

              <Text as="p" tone="subdued">
                Theme Editor → App Embeds → Enable Lava Favorites → Save
              </Text>
            </BlockStack>
          </Card>

          <Card>
            <BlockStack gap="500">
              <Text as="h2" variant="headingLg">
                Quick setup
              </Text>

              <List type="number">
                <List.Item>
                  Open Shopify Theme Customize.
                </List.Item>

                <List.Item>
                  Enable Lava Favorites App Embed.
                </List.Item>

                <List.Item>
                  Save changes.
                </List.Item>

                <List.Item>
                  Customers can now save their favorite products ❤️
                </List.Item>
              </List>

              <div className="setup-banner">
                <Text as="p">
                  ⚡ Average setup time: less than 60 seconds
                </Text>
              </div>
            </BlockStack>
          </Card>
        </BlockStack>

        <style>{`
          .tutorial-heading {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
          }

          .video-box {
            overflow: hidden;
            border-radius: 18px;
            background: #f6f6f7;
          }

          .video-box img {
            width: 100%;
            display: block;
          }

          .setup-banner {
            padding: 16px;
            border-radius: 14px;
            background: linear-gradient(
              135deg,
              rgba(255,81,47,.08),
              rgba(221,36,118,.08)
            );
          }
        `}</style>
      </Page>

      <FooterNav />
    </>
  );
}
