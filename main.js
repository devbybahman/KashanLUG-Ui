import "./src/styles/index.css";
import Alpine from "alpinejs";
import collapse from "@alpinejs/collapse";
import intersect from "@alpinejs/intersect";
import "./src/js/mainLayout";
import "@fontsource/vt323";
import Swiper from "swiper/bundle";
import "swiper/css/bundle";

window.Alpine = Alpine;
Alpine.plugin(collapse);
Alpine.plugin(intersect);
Alpine.start();
