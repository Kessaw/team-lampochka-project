export default class Filter {
    constructor({ list = null,
        filter = null,
        activeClass = null,
        url = null
    } = null) {
        this.list = document.querySelector(list);
        this.wrapper = this.list.querySelector('.wrapper');
        this.moreBtn = this.list.querySelector('.more');
        this.filter = document.querySelector(filter);
        this.input = this.filter.querySelector('#search');
        this.selects = this.filter.querySelectorAll('[name="select"]');
        this.optionBtn = this.filter.querySelectorAll('[name="optionBtn"]');
        this.url = url;
        this.activeClass = activeClass;
        this.cards = [];
    }

    async init() {
        this.data = await this.getData(this.url);

        const oldData = this.data.slice(0, 3);

        oldData.forEach(({
            id, difficultyText, locationDistrict, rating, title, description,
            distanceText, durationText, startPoint, tags,
            duration, difficulty, distance, category
        }) => {
            this.render(id, difficultyText, locationDistrict, rating, title, description,
                distanceText, durationText, startPoint, tags,
                duration, difficulty, distance, category);
        });

        this.showMore();
        this.search();

    }

    search() {

        this.input.addEventListener('input', () => {
            const value = this.input.value.toLowerCase();

            this.cards.forEach(card => {
                if (value === '' || card.getAttribute('data-title').includes(value)) {
                    card.style.display = 'grid';
                } else {
                    card.style.display = 'none';
                }
            });
        });

        this.selects.forEach(select => {
            select.addEventListener('change', () => {
                const attrName = select.getAttribute('data-search');
                const value = select.value;

                this.cards.forEach(card => {
                    let matches = true;

                    if (attrName === 'duration' && value !== 'all') {
                        const duration = Number(card.getAttribute('data-duration'));

                        if (value === 'inf') {
                            matches = duration > 240;
                        } else if (value === '1') {
                            matches = duration <= 60;
                        } else if (value === '2') {
                            matches = duration > 60 && duration <= 120;
                        } else if (value === '4') {
                            matches = duration > 120 && duration <= 240;
                        }
                    }

                    if (attrName === 'difficulty' && value !== 'all') {
                        const difficulty = card.getAttribute('data-difficulty');
                        matches = difficulty === value;
                    }

                    if (attrName === 'distance' && value !== 'all') {
                        const distance = Number(card.getAttribute('data-distance'));

                        if (value === 'inf') {
                            matches = distance > 10;
                        } else if (value === '5') {
                            matches = distance <= 5;
                        } else if (value === '10') {
                            matches = distance > 5 && distance <= 10;
                        }
                    }

                    card.style.display = matches ? 'grid' : 'none';
                });
            });
        });

        this.optionBtn.forEach(btn => {
            btn.addEventListener('click', () => {
                this.optionBtn.forEach(b => b.classList.remove('filter__options-btn_active'));
                btn.classList.add('filter__options-btn_active');

                const category = btn.getAttribute('data-category');

                this.cards.forEach(card => {
                    const cardCategories = card.getAttribute('data-categories').split(',');

                    let matches = true;
                    if (category !== 'all') {
                        matches = cardCategories.includes(category);
                    }

                    card.style.display = matches ? 'grid' : 'none';
                });
            });
        });

    }

    render(id, difficultyText, locationDistrict, rating, title, description,
        distanceText, durationText, startPoint, tags,
        duration, difficulty, distance, category) {

        const card = document.createElement('div');
        card.classList.add('list__card');
        card.setAttribute('data-id', id);
        card.setAttribute('data-title', title.toLowerCase());
        card.setAttribute('data-duration', duration);
        card.setAttribute('data-difficulty', difficulty);
        card.setAttribute('data-distance', distance);
        card.setAttribute('data-categories', category.join(','));


        card.innerHTML = `
            <div class="list__card-image">
                <p class="list__card-level paragraph-small">${difficultyText}</p>
                <span class="list__card-bookmark icon-bookmark-empty"></span>
            </div>
            <div class="list__card-content">
                <div class="list__card-header">
                    <p class="list__card-location paragraph-small paragraph-opacity">${locationDistrict}
                    </p>
                    <p class="list__card-rating paragraph-small">
                        <span class="icon-star"></span>${rating}
                    </p>
                </div>
                <h3 class="title-h3 list__card-title">${title}</h3>
                <p class="paragraph-small paragraph-opacity list__card-paragraph">${description}</p>
                <div class="list__card-footer">
                    <p class="paragraph-big">${distanceText} · ${durationText}</p>
                    <p class="list__card-start paragraph-small paragraph-opacity">Старт: ${startPoint}
                    </p>
                    <p class="list__card-view paragraph-small paragraph-opacity">${tags.join(', ')}
                    </p>
                    <span class="icon-link-ext"></span>
                </div>
            </div>
        `;

        this.wrapper.append(card);
        this.cards.push(card);
    }

    showMore() {
        const newData = this.data.slice(3);
        this.moreBtn.addEventListener('click', () => {
            newData.forEach(({
                id, difficultyText, locationDistrict, rating, title, description,
                distanceText, durationText, startPoint, tags,
                duration, difficulty, distance, category
            }) => {
                this.render(id, difficultyText, locationDistrict, rating, title, description,
                    distanceText, durationText, startPoint, tags,
                    duration, difficulty, distance, category);
            });

            this.moreBtn.style.visibility = 'hidden';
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
}