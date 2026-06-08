# Product Class in JavaScript

This project demonstrates the use of **JavaScript classes** to model products with properties and methods.  
It showcases how to:
- Create a `Product` class with `name` and `price`.
- Display product details using a method.
- Calculate total price including sales tax.

---

## 🚀 Features
- Object-oriented design with constructor and methods.
- `displayProduct()` method to show product details.
- `calculateTotal(salesTax)` method to compute price with tax.

---

## 📂 Example Code

```javascript
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  displayProduct() {
    console.log(`Product: ${this.name}`);
    console.log(`Price: $${this.price.toFixed(2)}`);
  }

  calculateTotal(salesTax) {
    return this.price + (this.price * salesTax);
  }
}

const salesTax = 0.05;

const product1 = new Product("Shirt", 90.99);
const product2 = new Product("Pant", 50.59);
const product3 = new Product("Underwear", 100);

product1.displayProduct();

const total = product3.calculateTotal(salesTax);
console.log(`Total price (with tax): $${total.toFixed(2)}`);
