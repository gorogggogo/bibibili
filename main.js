import { CARDS, RARITIES } from './cards.js';

class GameState {
    constructor() {
        this.collection = JSON.parse(localStorage.getItem('pk_collection')) || [];
        this.packsOpened = parseInt(localStorage.getItem('pk_packs')) || 0;
        this.save();
    }

    addCards(newCards) {
        newCards.forEach(card => {
            if (!this.collection.includes(card.id)) {
                this.collection.push(card.id);
            }
        });
        this.packsOpened++;
        this.save();
    }

    save() {
        localStorage.setItem('pk_collection', JSON.stringify(this.collection));
        localStorage.setItem('pk_packs', this.packsOpened.toString());
    }
}

const state = new GameState();

// UI Elements
const packView = document.getElementById('pack-view');
const collectionView = document.getElementById('collection-view');
const packResults = document.getElementById('pack-results');
const packTrigger = document.getElementById('pack-trigger');
const openBtn = document.getElementById('open-btn');
const collectionCount = document.getElementById('collection-count');
const packsCount = document.getElementById('packs-count');
const tabBtns = document.querySelectorAll('.tab-btn');

// Initialization
function init() {
    updateUI();
    setupEventListeners();
}

function updateUI() {
    collectionCount.textContent = state.collection.length;
    packsCount.textContent = state.packsOpened;
}

function setupEventListeners() {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchTab(tab);
        });
    });

    packTrigger.addEventListener('click', openPack);
    openBtn.addEventListener('click', () => {
        packResults.classList.add('hidden');
        packTrigger.classList.remove('hidden');
        openBtn.classList.add('hidden');
    });
}

function switchTab(tab) {
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    if (tab === 'pack') {
        packView.classList.remove('hidden');
        collectionView.classList.add('hidden');
    } else {
        packView.classList.add('hidden');
        collectionView.classList.remove('hidden');
        renderCollection();
    }
}

function getRandomRarity() {
    const rand = Math.random() * 100;
    let cumulative = 0;
    for (const [rarity, data] of Object.entries(RARITIES)) {
        cumulative += data.weight;
        if (rand <= cumulative) return rarity;
    }
    return 'common';
}

function openPack() {
    const results = [];
    // A pack has 5 cards
    for (let i = 0; i < 5; i++) {
        const rarity = getRandomRarity();
        const possibleCards = CARDS.filter(c => c.rarity === rarity);
        const card = possibleCards[Math.floor(Math.random() * possibleCards.length)] || CARDS[0];
        results.push(card);
    }

    state.addCards(results);
    updateUI();
    renderPackResults(results);
}

function renderPackResults(cards) {
    packTrigger.classList.add('hidden');
    packResults.classList.remove('hidden');
    openBtn.classList.remove('hidden');
    openBtn.textContent = 'Open Another Pack';

    packResults.innerHTML = '';
    cards.forEach((card, index) => {
        const cardEl = createCardElement(card, false);
        cardEl.style.animationDelay = `${index * 0.15}s`;
        packResults.appendChild(cardEl);

        // Auto flip after animation
        setTimeout(() => {
            cardEl.querySelector('.pokemon-card').classList.add('flipped');
        }, 500 + index * 150);
    });
}

function renderCollection() {
    collectionView.innerHTML = '';
    CARDS.forEach(card => {
        const isOwned = state.collection.includes(card.id);
        const cardEl = createCardElement(card, isOwned);
        if (!isOwned) cardEl.classList.add('not-owned');
        collectionView.appendChild(cardEl);
    });
}

function createCardElement(card, isFlipped = false) {
    const wrapper = document.createElement('div');
    wrapper.className = 'card-wrapper animate-appear';

    wrapper.innerHTML = `
        <div class="pokemon-card ${isFlipped ? 'flipped' : ''}">
            <div class="card-face card-back"></div>
            <div class="card-face card-front">
                <div class="rarity-badge ${card.rarity}">${card.rarity.replace('-', ' ')}</div>
                <div class="pokemon-img-placeholder">${card.emoji}</div>
                <div class="card-name">${card.name}</div>
            </div>
        </div>
    `;

    return wrapper;
}

init();
