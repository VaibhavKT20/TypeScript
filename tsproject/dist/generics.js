"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const score = [];
const names = [];
function indentityOne(val) {
    return val;
}
function indentityTwo(val) {
    return val;
}
function indentityThree(val) {
    return val;
}
indentityThree("3");
function indentityFour(val) {
    return val;
}
// indentityFour<Bottle>({})
function getSearchProducts(products) {
    const myIndex = 3;
    return products[myIndex];
}
const getMoreSearchProducts = (products) => {
    const myIndex = 4;
    return products[myIndex];
};
function anotherFunction(valOne, valTwo) {
    return {
        valOne,
        valTwo
    };
}
anotherFunction(3, {
    connection: "dburl",
    username: "admin",
    password: "1234"
});
class sellable {
    cart = [];
    addToCard(product) {
        this.cart.push(product);
    }
}
