// const AISLE=0
// const MIDDLE=1
// const WINDOW=2
// let seat;
// if(seat===AISLE){
//     console.log("something");
// }
var SeatChoice;
(function (SeatChoice) {
    SeatChoice["AISLE"] = "aisle";
    SeatChoice[SeatChoice["MIDDLE"] = 3] = "MIDDLE";
    SeatChoice[SeatChoice["WINDOW"] = 4] = "WINDOW";
    SeatChoice[SeatChoice["FOURTH"] = 5] = "FOURTH";
})(SeatChoice || (SeatChoice = {}));
var vkSeat = SeatChoice.AISLE;
