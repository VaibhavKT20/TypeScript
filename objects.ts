// const User={
//     name:"Vaibahv",
//     email:"vaibhav@example.dev",
//     isActive:true
// }


// function createUser({ name, isActive }: { name: string; isActive: boolean }) {
//   console.log(name, isActive);
// }

// createUser({ name: "Vaibhav", isActive: true });


// function createCourse():{name:string,price:number}{
//     return {name:"react.js",price:399}
// }

// let newUser={
//     name:"vaibhav",
//     isActive:false,
// }
// createUser(newUser)

//Type alias
// type User={
//     name:string;
//     email:string;
//     isActive:boolean
// }
// type Mystring=string
// function createUser(user:User):User{
//     return {name:"", email:"",isActive:true}
// }

// createUser({name:"",email:"",isActive:true})



type User={
    readonly _id:string
    name:string
    email:string
    isActive:boolean
    creditCardDetail?:number
}


let myUser:User={
    _id:"1234",
    name:"v",
    email:"v@v.com",
    isActive:false


}

type cardNumber={
    cardnumber:string
}
type cardDate={
    carddate:string
}

type cardDetails=cardNumber &cardDate &{
    cvv:number
}





myUser.email="v@gmail.com"
// myUser._id="123"; // not allowed












export{}