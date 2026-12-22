"use strict";

import Burger from "./modules/burger";
import Saved from "./modules/saved";

window.addEventListener('DOMContentLoaded', () => {
    const navigatorMenu = new Burger({
        openBtn: '.navigation__burger',
        menu: '.burger',
        activeClass: 'burger_active'
    }).init();

    const saved = new Saved({
        table: '.table',
        summary: '.summary',
        activeClass: 'table__choice-btn_active',
        url: 'http://localhost:3000/saved',
        collectionsUrl: 'http://localhost:3000/collections'
    }).init();
});