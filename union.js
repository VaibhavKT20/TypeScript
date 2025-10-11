var score = 33;
score = 44;
score = "55";
var vaibhav = { name: "vaibahv", id: 33 };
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
var data = [1, 2, 3];
var data2 = ["1", "2", "3"];
var data3 = ["1", "2", "3", 4, true]; //use any[] instead
var pi = 3.14;
var seatAllotment;
// seatAllotment="crew"
