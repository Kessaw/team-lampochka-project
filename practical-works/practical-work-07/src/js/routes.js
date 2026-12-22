"use strict";

import Burger from "./modules/burger";
import Filter from "./modules/filter";

window.addEventListener('DOMContentLoaded', () => {
    const navigatorMenu = new Burger({
        openBtn: '.navigation__burger',
        menu: '.burger',
        activeClass: 'burger_active'
    }).init();

    const filter = new Filter({
        list: '.list',
        filter: '.filter',
        activeClass: 'filter__options-btn_active',
        url: 'http://localhost:3000/routes',
        savedUrl: 'http://localhost:3000/saved'
    }).init();
});