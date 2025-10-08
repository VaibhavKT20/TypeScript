// String
let greetings: string = "Hello Vaibhav";
console.log(greetings.toLowerCase());

// Number
let userId: number = 336655;
console.log(userId);

// Boolean
let isLoggedIn: boolean = false;
console.log(isLoggedIn);

// Function returning string
function getHero() {
  return "thor";
}

let hero: string = getHero();
console.log(hero);

// Add two numbers
function addTwo(num: number) {
  return num + 2;
}

console.log(addTwo(5));

// Convert string to uppercase
function getUpper(val: string) {
  return val.toUpperCase();
}

console.log(getUpper("hello"));

// Signup user function
function signupUser(
  name: string,
  email: string,
  password: string,
  isPaid: boolean
) 
{
  return `${name}, ${email}, ${password}, ${isPaid}`;
}
console.log(signupUser("lorem", "lorem@example.com", "loremipsum123", true));



// Login user with default parameter
let loginUser = (name: string, email: string, isPaid: boolean = false) => {
  console.log(name, email, isPaid);
};
loginUser("h", "h@h.com");

// Arrow function example
const getHello = (s: string): string => {
  return `Hello ${s}`;
};
console.log(getHello("Vaibhav"));




// Array and map
const heros = ["thor", "spiderman", "ironman"];
heros.map((hero): string => {
  console.log(`Hero is ${hero}`);
  return `hero is ${hero}`;
});

// Function with void
function consoleError(errmsg: string): void {
  console.log(errmsg);
}
consoleError("This is an error");

// Function with void
function handleError(errmsg: string): void  {
    try{
        throw new Error(errmsg);
    }
    catch(err){
        console.error("Error:", (err as Error).message);
    }
}
handleError("Something went wrong");


export {};
