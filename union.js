"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let score = 33;
score = 44;
score = "55";
let vaibhav = { name: "vaibahv", id: 33 };
vaibhav = { username: "vk", id: 33 };
// function getDBId(id:number|string){
//     //making some api calls
//     console.log(`Db id is :${id}`);
// }
getDBId(3);
getDBId("3");
function getDBId(id) {
    if (typeof id === "string") {
        id.toUpperCase();
    }
}
//array
const data = [1, 2, 3];
const data2 = ["1", "2", "3"];
const data3 = ["1", "2", "3", 4, true]; //use any[] instead
let pi = 3.14;
let seatAllotment;
// seatAllotment="crew"
