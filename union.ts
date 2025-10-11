let score:number | string =33
score=44
score ="55"


type User={
    name:string;
    id:number;

}
type Admin={
    username:string;
    id:number;
    
}
let vaibhav:User |Admin={name:"vaibahv",id:33}

vaibhav={username:"vk",id:33};
// function getDBId(id:number|string){
//     //making some api calls
//     console.log(`Db id is :${id}`);
    
// }

getDBId(3);
getDBId("3");


function getDBId(id:number|string){
    if(typeof id==="string"){
        id.toUpperCase();
    }
    
}

//array

const data:number[]=[1,2,3];
const data2:string[]=["1","2","3"];
const data3:(string|number|boolean)[]=["1","2","3",4,true];  //use any[] instead

let pi:3.14=3.14

let seatAllotment:"aisle"|"middle"|"window"
// seatAllotment="crew"

