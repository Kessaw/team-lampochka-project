export default class Burger {
    constructor({ openBtn, menu, activeClass } = null) {
        this.openBtn = document.querySelector(openBtn);
        this.menu = document.querySelector(menu);
        this.closeBtn = this.menu.querySelector('.burger__header-close');
        this.activeClass = activeClass;
    }

    init() {

        this.trigger();
    }

    trigger() {
        this.openBtn.addEventListener('click', () => {
            this.menu.classList.add(this.activeClass);
            document.body.style.overflow = 'hidden';
        });

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => {
                this.menu.classList.remove(this.activeClass);
                document.body.style.overflow = '';
            });
        }
    }
}