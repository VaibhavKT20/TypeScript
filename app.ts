// Basic types

// primitive types - number, string, boolean



//primitive and reference


//number
// let a=12 //number

//array of number or array
// let arr=[1,2,3,"harsh"]; //array of number or array

// array
// let arr=[1,2,3,4,5] //array

//array of type number
// let arr:number[]=[1,2,3,4,5]; //array of type number

//tuples
// let arr:[string,number]=["harsh",12]; //tuples


//enum

// enum userRoles{
//     ADMIN="admin",
//     GUEST="guest",
//     SUPER_ADMIN="super_admin"
// }

// console.log(userRoles.SUPER_ADMIN);

//Any, Unknown, Void, Null, Undefined, Never

// let a:number
// a=true; //not possible

//any
// let a;

// let a:unknown;
// a=12;
// a="harsh"


// if(typeof a==="string"){
//     a.toUpperCase();
// }


// console.log(a);

// function something():void{
//     console.log("");
    
// }
// function something():number{
//     return 12;
// }

// let a=null;

// something()


// Type inference
// let a=12;







// Type annotation
// let b:number=12;

// function something(a:number,b:string):void{
//     console.log("happy!"); 
//     console.log(a+b);
      
// }

// something(12,"happy")


// Interfaces and Type Aliases
// interface User{
//     name:string,
//     email:string,
//     password:string
// }
// function getDataOfUser(obj:User){
//     console.log(obj.name);
//     console.log(obj.email);
//     console.log(obj.password);
    
// }

// getDataOfUser({name:"harsh",email:"h@h.com",password:"123"})

// const obj={
//     name:"harsh",
//     email:"h@h.com",
//     password:"123"
// }

// interface User{
//     name:string,
//     email:string,
//     password:string,
//     gender?:string
// }

// function something(obj:User){
//     obj.email
//     obj.name
//     obj.password
// }
// something({name:"v",email:"v@v.com",password:"v"})


//Extend Interface

// interface User{
//     name:string,
//     email:string,
//     password:string
// }

// interface Admin extends User{
//     admin:boolean
// }

// function something(obj:Admin):void{
//     console.log(obj.admin+" "+obj.name+" "+obj.email+" "+obj.password);
    
// }

// something({name:"v",email:"v@v.com",password:"v",admin:true});


// Type Alias

// let a:string|number|null

// type value=string|number|null;

// let a:value; 


// type arg=string|null;

// function something(obj:arg){

// }
// something("h")


//Intersection Type

// type User = {
//   name: string;
//   email: string;
// };

// type Admin = User & {
//   getDetails(user: string): void;
// };

// function something(a: Admin) {
//   a.getDetails(a.name);

//   return `${a.email}, ${a.name}`;
// }

// const admin: Admin = {
//   name: "Vaibhav",
//   email: "v@v.com",
//   getDetails(user: string) {
//     console.log(`Details for ${user}`);
//   }
// };

// console.log(something(admin));

// let a:string | null //union
// let b:string & null //intersection


















export{}




