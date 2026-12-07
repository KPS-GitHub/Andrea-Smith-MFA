import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { unsplashImageAsset } from "sanity-plugin-asset-source-unsplash";
import { documentTitleFromFieldName } from "sanity-document-title";
import { defineField, defineType } from "sanity";
import { hotspot } from "sanity-image-hotspot";

import { artworkSchema } from "./schema/artwork";

export default defineConfig({
  name: "andrea-smith-mfa-studio",
  title: "Andrea Smith — Gallery CMS",

  basePath: "/studio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Gallery")
          .items([
            S.document().schemaType("artwork").title("All Works").id("all-artworks"),
            S.document().schemaType("artwork").title("Featured").id("featured").filter(`_type == "artwork" && featured == true`).defaultLayout("grid"),
            S.document().schemaType("artwork").title("Available").id("available").filter(`_type == "artwork" && available == true`).defaultLayout("grid"),
            S.divider(),
            S.document().schemaType("artwork").title("All Artworks").id("all"),
          ]),
    }),
    visionTool(),
    unsplashImageAsset(),
  ],

  document: {
    newDocumentOptions: (prev, { creationContext }) => {
      if (creationContext.type === "globalShortcut") {
        return prev.filter((item) => item.templateId !== "blank-project");
      }
      return prev;
    },
    actions: (prev, context) =>
      context.documentType === "artwork"
        ? prev.filter((action) => !["unpublish", "delete"].includes(action.action))
        : prev,
  },
});
