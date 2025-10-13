const score:Array<number>=[]
const names:Array<string>=[]

function indentityOne(val:boolean|number):boolean|number{
    return val;
}

function indentityTwo(val:any):any{
    return val;

}

function indentityThree<Type>(val:Type):Type{
    return val;
}

indentityThree("3")

function indentityFour<T>(val:T):T{
    return val;
}

interface Bottle{
    brand:string,
    type:number,
}

// indentityFour<Bottle>({})

function getSearchProducts<T>(products: T[]): T | undefined {
    const myIndex=3;
    return products[myIndex];
}

const getMoreSearchProducts=<T>(products:T[]):T|undefined=>{
    const myIndex=4;
    return products[myIndex];
}
interface Database{
    connection:string,
    username:string,
    password:string
}
function anotherFunction<T,U extends Database>(valOne:T,valTwo:U):object{
    return {
        valOne,
        valTwo
    }
}

anotherFunction(3, {
  connection: "dburl",
  username: "admin",
  password: "1234"
});


interface Quiz{
    name:string,
    type:string
}

interface Course{
    name:string,
    author:string,
    subject:String
}

class sellable<T>{
    public cart:T[]=[]
    addToCard(product:T){
        this.cart.push(product)
    }
}
