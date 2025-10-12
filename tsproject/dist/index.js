"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    _courseCount = 1;
    email;
    name;
    city = "banglore";
    constructor(email, name, city) {
        this.email = email;
        this.name = name;
        if (city)
            this.city = city;
    }
    deleteToken() {
        console.log("Token Deleted");
    }
    get getAppleEmail() {
        return `apple ${this.email}`;
    }
    get courseCount() {
        return this._courseCount;
    }
    set courseCount(courseNumber) {
        if (courseNumber <= 1) {
            throw new Error("Course count should be more than 1");
        }
        this._courseCount = courseNumber;
    }
}
// const vaibhav=new User("v@v.com","v","b");
// console.log(vaibhav.getAppleEmail);
// vaibhav.deleteToken(); //private property not accessed outside the class
class subUser extends User {
    isFamily = true;
    changeCourseCount() {
        this._courseCount = 4;
    }
}
const vaibhav = new User("v@v.com", "v", "b");
console.log(vaibhav.getAppleEmail);
