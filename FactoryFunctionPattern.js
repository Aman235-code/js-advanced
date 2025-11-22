// Factory Function Pattern
// we create functions which create objects. Factory -> is a machine for creating objects

// it's a design pattern in which we write simple function that creates new objects and return to
// that function without using class or new keyword

// main idea is to control object creation through the function

// everytime you call the factory function you'll receive a new object which has your methods and
// the private data.

// Specially useful when you want objects of only one type like Users, Products, Tasks etc

function createProduct(name, price) {
    let stock = 10;
    return {
        name,
        price,
        checkStock() {
            console.log(stock)
        },
        buy(qty) {
            if (qty <= stock) {
                stock -= qty;
                console.log("Booked - " + stock + " pieces left")
            }
            else {
                console.log("Out of stock")
            }
        },
        refill(qty) {
            stock += qty;
            console.log("Refilled the stock " + stock + " pieces now")
        }
    }
}

let iphone = createProduct("iphone", 70000);
// console.log(iphone)
// iphone.buy(23)
// iphone.buy(6)
// iphone.checkStock()

let kitkat = createProduct("kitkat", 10)
// iphone.checkStock()
// kitkat.checkStock()
// kitkat.buy(5)
// iphone.checkStock()
// kitkat.checkStock()