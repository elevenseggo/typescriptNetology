import Buyable from '../domain/Buyable';
export default class Cart {
    private items: Buyable[] = [];

   add(item: Buyable): void {
    this.items.push(item);
   }

   getAll(): Buyable[] {
    return [...this.items];
   }
    calculateTotalPrice(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }

    calculateTotalPriceWithDiscount(discount: number): number {
        if (discount < 0 || discount > 100) {
            throw new Error('Скидка не должна быть меньше 0 или больше 100');
        }
        const total = this.calculateTotalPrice();
        return total * (1 - discount / 100);
    }

    removeItemById(id: number): void {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
}