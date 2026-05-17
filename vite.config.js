import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        posts: resolve(__dirname, "posts.html"),
        team: resolve(__dirname, "team.html"),
        team: resolve(__dirname, "single-post.html"),
      },
    },
  },
});
