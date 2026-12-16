"use strict";

import Burger from "./modules/burger";
import Slider from "./modules/slider";

window.addEventListener('DOMContentLoaded', () => {
    const navigatorMenu = new Burger({
        openBtn: '.navigation__burger',
        menu: '.burger',
        activeClass: 'burger_active'
    }).init();

    const sliderMain = new Slider({
        slider: '.favorites__slider',
        url: 'http://localhost:3000/routes'
    }).init();
});