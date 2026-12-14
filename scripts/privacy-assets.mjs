import { existsSync } from "node:fs";

const retiredPaths = [
  "foto.jpeg",
  "projects/clients.jpg",
  "projects/dashboard.jpg",
  "projects/foro-hub.png",
  "projects/item.jpg",
  "projects/orders.jpg",
  "projects/products.jpg",
  "projects/profesor-musica.png",
  "projects/store.jpg",
];

function checkDirectory(directory) {
  if (retiredPaths.some((file) => existsSync(new URL(file, directory)))) {
    throw new Error("A retired privacy asset is present. Remove it before publishing.");
  }
}

/** @returns {import("astro").AstroIntegration} */
export default function privacyAssets() {
  return {
    name: "privacy-assets",
    hooks: {
      "astro:build:start"() {
        checkDirectory(new URL("../public/", import.meta.url));
      },
      "astro:build:done"({ dir }) {
        checkDirectory(dir);
      },
    },
  };
}
