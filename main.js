import './style.css';
import '@fontsource/vt323';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

import collapse from '@alpinejs/collapse';
import intersect from '@alpinejs/intersect';
import Alpine from 'alpinejs';
window.Alpine = Alpine;
Alpine.plugin(collapse);
Alpine.plugin(intersect);
Alpine.start();
