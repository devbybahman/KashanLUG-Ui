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
        post: resolve(__dirname, "single-post.html"),
        profile: resolve(__dirname, "profile.html"),
        login: resolve(__dirname, "Login.html"),
        resume: resolve(__dirname, "resume.html"),
        about: resolve(__dirname, "about-us.html"),
      },
    },
  },
});
