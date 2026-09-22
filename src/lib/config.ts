import { version } from "../../package.json"

/** Vite exposes these values publicly and replaces them at build time. */
export const appConfig = {
  title: import.meta.env.VITE_APP_TITLE?.trim() || "Nexora UI",
  version: import.meta.env.VITE_APP_VERSION?.trim() || version,
  repositoryUrl: import.meta.env.VITE_REPOSITORY_URL?.trim() || "",
}
