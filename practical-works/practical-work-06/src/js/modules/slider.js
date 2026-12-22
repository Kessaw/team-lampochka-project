export default class Slider {
    constructor({ slider, url } = null) {
        this.slider = document.querySelector(slider);
        this.wrapper = this.slider.querySelector('.favorites__wrapper');
        this.track = this.slider.querySelector('.track');
        this.prevBtn = this.slider.querySelector('.prev');
        this.nextBtn = this.slider.querySelector('.next');
        this.url = url;
        this.slides = [];
    }

    async init() {
        const data = await this.getData(this.url);

        data.forEach((
            {
                difficultyText,
                locationDistrict,
                rating,
                title,
                distanceText,
                durationText
            }) => {
            this.render(difficultyText, locationDistrict, rating, title, distanceText, durationText);
        });

        this.calcWidthTrack(this.slides[0].offsetWidth, this.slides.length);
        this.trigger(this.slides[0].offsetWidth);
    }

    calcWidthTrack(widthSlide, countSlides) {
        const gap = parseInt(window.getComputedStyle(this.track).columnGap);
        this.track.style.width = `${widthSlide * countSlides + gap * (countSlides - 1)}px`;
    }

    trigger(widthSlide) {
        let offset = 0;

        this.nextBtn.addEventListener('click', (e) => {
            const gap = 24;
            const trackWidth = parseInt(window.getComputedStyle(this.track).width);
            const visibleWidth = this.wrapper.offsetWidth;
            const maxOffset = -(trackWidth - visibleWidth);

            if (offset > maxOffset) {
                offset -= (widthSlide + gap);
                if (offset < maxOffset) offset = maxOffset;
                this.track.style.transform = `translateX(${offset}px)`;
            }
        });

        this.prevBtn.addEventListener('click', (e) => {
            const gap = 24;

            if (offset < 0) {
                offset += (widthSlide + gap);
                if (offset > 0) offset = 0;
                this.track.style.transform = `translateX(${offset}px)`;
            }
        });
    }

    async getData(url) {
        try {
            const reposnse = await fetch(url);

            return await reposnse.json()
        } catch (e) {
            console.error(e);
        }
    }

    render(difficultyText, locationDistrict, rating, title, distanceText, durationText) {

        const slide = document.createElement('div');
        slide.classList.add('favorites__slide');

        slide.innerHTML = `
        <div class="favorites__slide-image">
            <p class="favorites__slide-level paragraph-small">${difficultyText}</p>
            <span class="favorites__slide-bookmark icon-bookmark-empty"></span>
        </div>
        <div class="favorites__slide-content">
            <div class="favorites__slide-header">
                <p class="favorites__slide-location paragraph-small paragraph-opacity">${locationDistrict}
                </p>
                <p class="favorites__slide-rating paragraph-small">
                    <span class="icon-star"></span>${rating}
                </p>
            </div>
            <h3 class="title-h3">${title}</h3>
            <div class="favorites__slide-footer">
                <p class="paragraph-small paragraph-opacity">${distanceText} · ${durationText}</p>
                <a href="#" class="paragraph-small">Подробнее <span class="icon-link-ext"></span></a>
            </div>
        </div>
        `;

        this.track.append(slide);
        this.slides.push(slide);
    }
}