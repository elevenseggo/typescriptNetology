import Card from './domain/Card';
import Cart from './service/Cart';
const cart = new Cart;

const avengers = new Card (
    1,
    'Мстители',
    365,
    'The Avengers',
    'IMAX',
    '2012',
    'США',
    'Avengers Assemble',
    'фантастика, боевик, фэнтези, приключения',
    '137 мин./02:17',
    'images/poster.jpg'
);

cart.add(avengers);

console.log('Товары в корзине:', cart.getAll());