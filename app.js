"use strict";
// Basic types
Object.defineProperty(exports, "__esModule", { value: true });
function something(obj) {
    console.log(obj.admin + " " + obj.name + " " + obj.email + " " + obj.password);
}
something({ name: "v", email: "v@v.com", password: "v", admin: true });
