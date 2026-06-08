class product{
  constructor(name, price){
    this.name = name;
    this.price = price;
  }

  displayProduct(){
    console.log(`product: ${this.name}`)
    console.log(`price: $${this.price.toFixed(2)}`)
  }

  calculateTotal(salexTax){
    return this.price + (this.price * salesTax)
  }
};
const salesTax = 0.05;

const product1 = new product("shirt", 90.99);
const product2 = new product("pant", 50.59);
const product3 = new product("Underwear",100);

product1.displayProduct();

const total = product3.calculateTotal(salesTax);
console.log(`Total price (with tax): $${total.toFixed(2)}`);