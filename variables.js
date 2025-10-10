"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// String
let greetings = "Hello Vaibhav";
console.log(greetings.toLowerCase());
// Number
let userId = 336655;
console.log(userId);
// Boolean
let isLoggedIn = false;
console.log(isLoggedIn);
// Function returning string
function getHero() {
    return "thor";
}
let hero = getHero();
console.log(hero);
// Add two numbers
function addTwo(num) {
    return num + 2;
}
console.log(addTwo(5));
// Convert string to uppercase
function getUpper(val) {
    return val.toUpperCase();
}
console.log(getUpper("hello"));
// Signup user function
function signupUser(name, email, password, isPaid) {
    return `${name}, ${email}, ${password}, ${isPaid}`;
}
console.log(signupUser("lorem", "lorem@example.com", "loremipsum123", true));
// Login user with default parameter
let loginUser = (name, email, isPaid = false) => {
    console.log(name, email, isPaid);
};
loginUser("h", "h@h.com");
// Arrow function example
const getHello = (s) => {
    return `Hello ${s}`;
};
console.log(getHello("Vaibhav"));
// Array and map
const heros = ["thor", "spiderman", "ironman"];
heros.map((hero) => {
    console.log(`Hero is ${hero}`);
    return `hero is ${hero}`;
});
// Function with void
function consoleError(errmsg) {
    console.log(errmsg);
}
consoleError("This is an error");
// Function with void
function handleError(errmsg) {
    try {
        throw new Error(errmsg);
    }
    catch (err) {
        console.error("Error:", err.message);
    }
}
handleError("Something went wrong");
//# sourceMappingURL=variables.js.map