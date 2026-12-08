// Початкові дані мок-сервера. Не змінюйте цей файл.
export const PRODUCTS = [
  { id: 1, title: 'Чашка «Ранкова кава»', category: 'Посуд', price: 240, stock: 12, total: 20, color: '#c0703a' },
  { id: 2, title: 'Термос туристичний', category: 'Посуд', price: 890, stock: 4, total: 10, color: '#3a6ea5' },
  { id: 3, title: 'Блокнот у крапку', category: 'Канцелярія', price: 160, stock: 30, total: 30, color: '#e0b03a', noFavorites: true },
  { id: 4, title: 'Ручка гелева, набір', category: 'Канцелярія', price: 95, stock: 0, total: 25, color: '#2f2f2f' },
  { id: 5, title: 'Рюкзак міський', category: 'Аксесуари', price: 1450, stock: 3, total: 8, color: '#4a7a4a' },
  { id: 6, title: 'Шопер полотняний', category: 'Аксесуари', price: 320, stock: 15, total: 20, color: '#d9c7a1' },
  { id: 7, title: 'Свічка ароматична', category: 'Декор', price: 280, stock: 0, total: 12, color: '#b56576' },
  { id: 8, title: 'Постер «Карпати»', category: 'Декор', price: 410, stock: 6, total: 10, color: '#6d8a96' },
  { id: 9, title: 'Тарілка керамічна', category: 'Посуд', price: 310, stock: 9, total: 18, color: '#8a5a44' },
  { id: 10, title: 'Планер на рік', category: 'Канцелярія', price: 450, stock: 2, total: 10, color: '#5e548e' },
];

export const REVIEWS = [
  { id: 1, productId: 1, author: 'Олена', rating: 5, text: 'Тримає тепло, гарна глазур.' },
  { id: 2, productId: 1, author: 'Ігор', rating: 4, text: 'Трохи важка, але красива.' },
  { id: 3, productId: 2, author: 'Марта', rating: 5, text: 'Чай гарячий навіть увечері.' },
  { id: 4, productId: 5, author: 'Тарас', rating: 4, text: 'Місткий, зручні лямки.' },
];
