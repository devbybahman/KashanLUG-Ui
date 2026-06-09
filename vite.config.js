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
        "post-1": resolve(__dirname, "post-1.html"),
      "post-2": resolve(__dirname, "post-2.html"),
    "post-3": resolve(__dirname, "post-3.html"),
  profile: resolve(__dirname, "profile.html"),
  login: resolve(__dirname, "Login.html"),
  resume: resolve(__dirname, "resume.html"),
  about: resolve(__dirname, "about-us.html"),
},
    },
  },
});
