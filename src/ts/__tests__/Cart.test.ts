import Cart from '../service/Cart';
import Card from '../domain/Card';

describe('Cart class', () => {
    let cart: Cart;
    let movie1: Card;
    let movie2: Card;
    let movie3: Card;

    beforeEach(() => {
        cart = new Cart();
        
        movie1 = new Card(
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

        movie2 = new Card(
            2,
            'Аватар',
            400,
            'Avatar',
            'IMAX 3D',
            '2009',
            'США',
            'Avatar',
            'фантастика, боевик, драма',
            '162 мин./02:42',
            'images/avatar.jpg'
        );

        movie3 = new Card(
            3,
            'Титаник',
            350,
            'Titanic',
            'IMAX',
            '1997',
            'США',
            'Titanic',
            'драма, мелодрама',
            '194 мин./03:14',
            'images/titanic.jpg'
        );
    });

    test('new cart should be empty', () => {
        expect(cart.getAll()).toEqual([]);
    });

    test('add item to cart', () => {
        cart.add(movie1);
        expect(cart.getAll().length).toBe(1);
        expect(cart.getAll()[0]).toBe(movie1);
    });

    test('add multiple items to cart', () => {
        cart.add(movie1);
        cart.add(movie2);
        
        const items = cart.getAll();
        expect(items.length).toBe(2);
        expect(items[0]).toBe(movie1);
        expect(items[1]).toBe(movie2);
    });

    test('getAll returns copy of items array', () => {
        cart.add(movie1);
        
        const items = cart.getAll();
        const items2 = cart.getAll();
        
        expect(items).not.toBe(items2);
        expect(items).toEqual(items2);
    });

    describe('calculateTotalPrice', () => {
        test('should return 0 for empty cart', () => {
            expect(cart.calculateTotalPrice()).toBe(0);
        });

        test('should calculate total price for single item', () => {
            cart.add(movie1);
            expect(cart.calculateTotalPrice()).toBe(365);
        });

        test('should calculate total price for multiple items', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            expect(cart.calculateTotalPrice()).toBe(365 + 400 + 350);
        });

        test('should return correct type number', () => {
            cart.add(movie1);
            expect(typeof cart.calculateTotalPrice()).toBe('number');
        });
    });

    describe('calculateTotalPriceWithDiscount', () => {
        test('should return 0 for empty cart with any discount', () => {
            expect(cart.calculateTotalPriceWithDiscount(10)).toBe(0);
            expect(cart.calculateTotalPriceWithDiscount(50)).toBe(0);
            expect(cart.calculateTotalPriceWithDiscount(100)).toBe(0);
        });

        test('should calculate price with discount for single item', () => {
            cart.add(movie1);
            expect(cart.calculateTotalPriceWithDiscount(10)).toBe(365 * 0.9);
            expect(cart.calculateTotalPriceWithDiscount(50)).toBe(365 * 0.5);
        });

        test('should calculate price with discount for multiple items', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            
            const total = 365 + 400 + 350;
            expect(cart.calculateTotalPriceWithDiscount(10)).toBe(total * 0.9);
            expect(cart.calculateTotalPriceWithDiscount(25)).toBe(total * 0.75);
            expect(cart.calculateTotalPriceWithDiscount(100)).toBe(0);
        });

        test('should throw error for invalid discount values', () => {
            cart.add(movie1);
            
            expect(() => cart.calculateTotalPriceWithDiscount(-1)).toThrow('Скидка не должна быть меньше 0 или больше 100');
            expect(() => cart.calculateTotalPriceWithDiscount(101)).toThrow('Скидка не должна быть меньше 0 или больше 100');
            expect(() => cart.calculateTotalPriceWithDiscount(-50)).toThrow('Скидка не должна быть меньше 0 или больше 100');
            expect(() => cart.calculateTotalPriceWithDiscount(150)).toThrow('Скидка не должна быть меньше 0 или больше 100');
        });

        test('should handle discount as floating point number', () => {
            cart.add(movie1);
            cart.add(movie2);
            
            const total = 365 + 400;
            expect(cart.calculateTotalPriceWithDiscount(10.5)).toBe(total * (1 - 10.5 / 100));
            expect(cart.calculateTotalPriceWithDiscount(33.33)).toBe(total * (1 - 33.33 / 100));
        });

        test('should return correct type number', () => {
            cart.add(movie1);
            expect(typeof cart.calculateTotalPriceWithDiscount(10)).toBe('number');
        });
    });

    describe('removeItemById', () => {
        test('should remove existing item by id', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            
            cart.removeItemById(2);
            
            const items = cart.getAll();
            expect(items.length).toBe(2);
            expect(items.find(item => item.id === 2)).toBeUndefined();
            expect(items[0]).toBe(movie1);
            expect(items[1]).toBe(movie3);
        });

        test('should remove first item', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            
            cart.removeItemById(1);
            
            const items = cart.getAll();
            expect(items.length).toBe(2);
            expect(items[0]).toBe(movie2);
            expect(items[1]).toBe(movie3);
        });

        test('should remove last item', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            
            cart.removeItemById(3);
            
            const items = cart.getAll();
            expect(items.length).toBe(2);
            expect(items[0]).toBe(movie1);
            expect(items[1]).toBe(movie2);
        });

        test('should do nothing when removing non-existent id', () => {
            cart.add(movie1);
            cart.add(movie2);
            
            cart.removeItemById(999);
            
            const items = cart.getAll();
            expect(items.length).toBe(2);
            expect(items[0]).toBe(movie1);
            expect(items[1]).toBe(movie2);
        });

        test('should handle removing from empty cart', () => {
            expect(() => cart.removeItemById(1)).not.toThrow();
            expect(cart.getAll()).toEqual([]);
        });

        test('should remove only one item when multiple have same id (if possible)', () => {

            cart.add(movie1);
            cart.add(movie1);
            
            cart.removeItemById(1);
            
            expect(cart.getAll().length).toBe(1);
            expect(cart.getAll()[0]).toBe(movie1);
        });

        test('should maintain correct total price after removal', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            
            expect(cart.calculateTotalPrice()).toBe(365 + 400 + 350);
            
            cart.removeItemById(2);
            
            expect(cart.calculateTotalPrice()).toBe(365 + 350);
            
            cart.removeItemById(1);
            
            expect(cart.calculateTotalPrice()).toBe(350);
        });

        test('should maintain correct discounted price after removal', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.add(movie3);
            
            const totalWithDiscount10 = (365 + 400 + 350) * 0.9;
            expect(cart.calculateTotalPriceWithDiscount(10)).toBe(totalWithDiscount10);
            
            cart.removeItemById(2);
            
            const newTotalWithDiscount10 = (365 + 350) * 0.9;
            expect(cart.calculateTotalPriceWithDiscount(10)).toBe(newTotalWithDiscount10);
        });

        test('removeItemById should return void', () => {
            cart.add(movie1);
            const result = cart.removeItemById(1);
            expect(result).toBeUndefined();
        });
    });

    describe('combined operations', () => {
        test('should handle sequence of add, remove and calculate operations', () => {

            expect(cart.calculateTotalPrice()).toBe(0);
            

            cart.add(movie1);
            cart.add(movie2);
            expect(cart.calculateTotalPrice()).toBe(765);
            

            cart.removeItemById(1);
            expect(cart.calculateTotalPrice()).toBe(400);
            
            cart.add(movie3);
            expect(cart.calculateTotalPrice()).toBe(750);
            
            expect(cart.calculateTotalPriceWithDiscount(20)).toBe(600);
            
            cart.removeItemById(2);
            cart.removeItemById(3);
            expect(cart.calculateTotalPrice()).toBe(0);
        });

        test('should work with different discount values after modifications', () => {
            cart.add(movie1);
            cart.add(movie2);
            
            const total = 765;
            
            expect(cart.calculateTotalPriceWithDiscount(0)).toBe(total);
            expect(cart.calculateTotalPriceWithDiscount(50)).toBe(total * 0.5);
            
            cart.removeItemById(1);
            
            const newTotal = 400;
            expect(cart.calculateTotalPriceWithDiscount(0)).toBe(newTotal);
            expect(cart.calculateTotalPriceWithDiscount(50)).toBe(newTotal * 0.5);
        });
    });
});