export default class Saved {
    constructor({ table = null,
        summary = null,
        activeClass = null,
        url = null,
        collectionsUrl = null
    } = null) {
        this.table = document.querySelector(table);
        this.header = this.table.querySelector('.table__header');
        this.choice = this.table.querySelector('.table__choice');
        this.newBtn = this.table.querySelector('.table__new-btn');
        this.infoTitle = this.table.querySelector('.table__info .title-h3');
        this.infoCount = this.table.querySelector('.table__info .paragraph-big');
        this.summary = document.querySelector(summary);
        this.blocks = this.summary.querySelectorAll('.summary__block h4');
        this.url = url;
        this.collectionsUrl = collectionsUrl;
        this.activeClass = activeClass;
        this.saved = [];
        this.collections = [];
        this.activeCollection = 'all';
    }

    async init() {
        this.saved = await this.getData(this.url) || [];
        this.collections = await this.getData(this.collectionsUrl) || [];

        this.renderCollections();
        this.renderRows();
        this.renderSummary();
        this.newCollection();
        this.closeMenusOutside();
    }

    renderCollections() {
        const button = (id, title, count, deletable) => `
            <button class="table__choice-btn ${this.activeCollection === id ? this.activeClass : ''}" data-collection="${id}">
                <p class="paragraph-small">${title}</p>
                <p class="paragraph-small ${this.activeCollection === id ? '' : 'paragraph-opacity'}">${count}</p>
                ${deletable ? `<span class="table__choice-delete" data-delete="${id}">×</span>` : ''}
            </button>
        `;

        this.choice.innerHTML = button('all', 'Все маршруты', this.saved.length, false) +
            this.collections.map(({ id, title }) => {
                const count = this.saved.filter(item => item.collection === id).length;
                return button(id, title, count, true);
            }).join('');

        this.choice.querySelectorAll('.table__choice-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.activeCollection = btn.getAttribute('data-collection');
                this.renderCollections();
                this.renderRows();
            });
        });

        this.choice.querySelectorAll('.table__choice-delete').forEach(span => {
            span.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteCollection(span.getAttribute('data-delete'));
            });
        });
    }

    async deleteCollection(id) {
        const collection = this.collections.find(item => item.id === id);

        if (!confirm(`Удалить коллекцию «${collection.title}»? Маршруты останутся в сохранённых.`)) return;

        await fetch(`${this.collectionsUrl}/${id}`, { method: 'DELETE' });

        const affected = this.saved.filter(item => item.collection === id);

        await Promise.all(affected.map(item => fetch(`${this.url}/${item.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ collection: '' })
        })));

        affected.forEach(item => item.collection = '');
        this.collections = this.collections.filter(item => item.id !== id);

        if (this.activeCollection === id) {
            this.activeCollection = 'all';
        }

        this.renderCollections();
        this.renderRows();
    }

    renderRows() {
        const data = this.activeCollection === 'all'
            ? this.saved
            : this.saved.filter(item => item.collection === this.activeCollection);

        const current = this.collections.find(({ id }) => id === this.activeCollection);
        this.infoTitle.textContent = current ? current.title : 'Все маршруты';
        this.infoCount.textContent = data.length;

        this.header.innerHTML = `
            <div class="table__row table__row--head">
                <div class="table__col table__col--route">Маршрут</div>
                <div class="table__col table__col--distance">Расстояние</div>
                <div class="table__col table__col--time">Время</div>
                <div class="table__col table__col--difficulty">Сложность</div>
                <div class="table__col table__col--action"></div>
            </div>
        `;

        if (data.length === 0) {
            this.header.insertAdjacentHTML('beforeend', `
                <p class="paragraph-small paragraph-opacity table__empty">Здесь пока пусто. Добавьте маршрут из каталога.</p>
            `);
        }

        data.forEach(item => this.render(item));

        this.header.insertAdjacentHTML('beforeend', `
            <div class="table__footer">
                <p class="paragraph-small paragraph-opacity">Показаны все ${data.length} ${this.plural(data.length, ['маршрут', 'маршрута', 'маршрутов'])}</p>
            </div>
        `);
    }

    render({ id, title, location, locationDistrict, image, distanceText, durationText,
        difficulty, difficultyText, collection }) {

        const row = document.createElement('div');
        row.classList.add('table__row');
        row.setAttribute('data-id', id);

        const badgeClass = difficulty === 'easy' ? 'badge--light' : 'badge--medium';
        const place = location || locationDistrict || '';
        const src = image || '/src/assets/img/Алтай.jpg';
        const current = this.collections.find(item => item.id === collection);
        const subtitle = current ? `${place} · ${current.title}` : place;

        row.innerHTML = `
            <div class="table__col table__col--route">
                <div class="route-card">
                    <img src="${src}" alt="${title}" class="route-card__img">
                    <div class="route-card__info">
                        <p class="route-card__title">${title}</p>
                        <p class="route-card__subtitle paragraph-small paragraph-opacity">${subtitle}</p>
                    </div>
                </div>
            </div>
            <div class="table__col table__col--distance">
                <p class="paragraph-small">${distanceText}</p>
            </div>
            <div class="table__col table__col--time">
                <p class="paragraph-small">${durationText}</p>
            </div>
            <div class="table__col table__col--difficulty">
                <span class="badge ${badgeClass}">${difficultyText}</span>
            </div>
            <div class="table__col table__col--action">
                <div class="route-actions">
                    <button class="btn-collection">В коллекцию</button>
                    <div class="route-actions__menu">
                        <button class="route-actions__item ${collection === '' ? 'route-actions__item_active' : ''}" data-collection="">Без коллекции</button>
                        ${this.collections.map(col => `
                            <button class="route-actions__item ${col.id === collection ? 'route-actions__item_active' : ''}" data-collection="${col.id}">${col.title}</button>
                        `).join('')}
                    </div>
                    <button class="btn-delete">Удалить маршрут</button>
                </div>
            </div>
        `;

        const actions = row.querySelector('.route-actions');

        row.querySelector('.btn-collection').addEventListener('click', () => {
            const isOpen = actions.classList.contains('route-actions_open');
            this.closeMenus();

            if (!isOpen) {
                actions.classList.add('route-actions_open');
            }
        });

        row.querySelectorAll('.route-actions__item').forEach(btn => {
            btn.addEventListener('click', async () => {
                const value = btn.getAttribute('data-collection');

                await fetch(`${this.url}/${id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ collection: value })
                });

                const item = this.saved.find(item => item.id === id);
                item.collection = value;
                this.renderCollections();
                this.renderRows();
            });
        });

        row.querySelector('.btn-delete').addEventListener('click', async () => {
            await fetch(`${this.url}/${id}`, { method: 'DELETE' });
            this.saved = this.saved.filter(item => item.id !== id);
            this.renderCollections();
            this.renderRows();
            this.renderSummary();
        });

        this.header.append(row);
    }

    closeMenus() {
        this.header.querySelectorAll('.route-actions_open')
            .forEach(el => el.classList.remove('route-actions_open'));
    }

    closeMenusOutside() {
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.route-actions')) {
                this.closeMenus();
            }
        });
    }

    renderSummary() {
        const distance = this.saved.reduce((sum, item) => sum + Number(item.distance), 0);
        const duration = this.saved.reduce((sum, item) => sum + Number(item.duration), 0);

        const hours = Math.floor(duration / 60);
        const minutes = duration % 60;

        this.blocks[0].textContent = this.saved.length;
        this.blocks[1].textContent = `${distance.toFixed(1).replace('.', ',')} км`;
        this.blocks[2].textContent = hours > 0 ? `${hours} ч ${minutes} мин` : `${minutes} мин`;
    }

    newCollection() {
        this.newBtn.addEventListener('click', async () => {
            const title = prompt('Название новой коллекции');

            if (!title || !title.trim()) return;

            const response = await fetch(this.collectionsUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: title.trim() })
            });

            const collection = await response.json();
            this.collections.push(collection);
            this.renderCollections();
            this.renderRows();
        });
    }

    plural(n, forms) {
        const mod10 = n % 10;
        const mod100 = n % 100;

        if (mod10 === 1 && mod100 !== 11) return forms[0];
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
        return forms[2];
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