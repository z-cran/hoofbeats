import type { NextConfig } from "next";

// Static files only. GitHub Pages serves the site under /<repo name>, set by the workflow.
const config: NextConfig = { output: "export", basePath: process.env.BASE_PATH ?? "" };
export default config;
