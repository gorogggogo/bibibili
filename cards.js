export const CARDS = [
    { id: 'p001', name: 'Bulbasaur', rarity: 'common', emoji: '🌿' },
    { id: 'p002', name: 'Ivysaur', rarity: 'uncommon', emoji: '🍃' },
    { id: 'p003', name: 'Venusaur', rarity: 'rare', emoji: '🌺' },
    { id: 'p004', name: 'Charmander', rarity: 'common', emoji: '🔥' },
    { id: 'p005', name: 'Charmeleon', rarity: 'uncommon', emoji: '💥' },
    { id: 'p006', name: 'Charizard', rarity: 'ultra-rare', emoji: '🐉' },
    { id: 'p007', name: 'Squirtle', rarity: 'common', emoji: '💧' },
    { id: 'p008', name: 'Wartortle', rarity: 'uncommon', emoji: '🌊' },
    { id: 'p009', name: 'Blastoise', rarity: 'ultra-rare', emoji: '🐢' },
    { id: 'p025', name: 'Pikachu', rarity: 'rare', emoji: '⚡' },
    { id: 'p150', name: 'Mewtwo', rarity: 'god-rare', emoji: '🔮' },
    { id: 'p151', name: 'Mew', rarity: 'god-rare', emoji: '✨' },
];

export const RARITIES = {
    common: { weight: 70, label: 'Common' },
    uncommon: { weight: 20, label: 'Uncommon' },
    rare: { weight: 7, label: 'Rare' },
    'ultra-rare': { weight: 2.5, label: 'Ultra Rare' },
    'god-rare': { weight: 0.5, label: 'God Rare' },
};
