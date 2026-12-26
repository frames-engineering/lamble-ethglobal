import path from "node:path";

const config = {
  plugins: {
    // All UI lives in src. Scanning the research and release archives exhausts build memory.
    "@tailwindcss/postcss": { base: path.resolve("src") },
  },
};

export default config;
