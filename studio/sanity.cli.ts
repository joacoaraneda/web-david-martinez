import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "sinconfigurar",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // Dirección del panel: https://drmartinez.sanity.studio (se puede cambiar al hacer deploy)
  studioHost: "drmartinez",
  deployment: { autoUpdates: true, appId: "mb6o3go96h7u632undnlhxzx" },
});
