"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// String
var greetings = "Hello Vaibhav";
console.log(greetings.toLowerCase());
// Number
var userId = 336655;
console.log(userId);
// Boolean
var isLoggedIn = false;
console.log(isLoggedIn);
// Function returning string
function getHero() {
    return "thor";
}
var hero = getHero();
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
    return "".concat(name, ", ").concat(email, ", ").concat(password, ", ").concat(isPaid);
}
console.log(signupUser("lorem", "lorem@example.com", "loremipsum123", true));
// Login user with default parameter
var loginUser = function (name, email, isPaid) {
    if (isPaid === void 0) { isPaid = false; }
    console.log(name, email, isPaid);
};
loginUser("h", "h@h.com");
// Arrow function example
var getHello = function (s) {
    return "Hello ".concat(s);
};
console.log(getHello("Vaibhav"));
// Array and map
var heros = ["thor", "spiderman", "ironman"];
heros.map(function (hero) {
    console.log("Hero is ".concat(hero));
    return "hero is ".concat(hero);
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
