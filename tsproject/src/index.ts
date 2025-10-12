class User{
    protected _courseCount=1
    public email:string
    private name:string
    readonly city:String="banglore"
    constructor(email:string,name:string,city?:string){
        this.email=email;
        this.name=name;
        if (city) this.city = city;
    }

    private deleteToken(){
        console.log("Token Deleted");
        
    }
    get getAppleEmail():string{
        return `apple ${this.email}`
    }
    get courseCount():number{
        return this._courseCount
    }
    set courseCount(courseNumber){
        if(courseNumber<=1){
            throw new Error("Course count should be more than 1")
        }
        this._courseCount=courseNumber;
    }
}



// const vaibhav=new User("v@v.com","v","b");
// console.log(vaibhav.getAppleEmail);
// vaibhav.deleteToken(); //private property not accessed outside the class


class subUser extends User{
    isFamily:boolean=true;
    changeCourseCount(){
        this._courseCount=4;
    }
}

const vaibhav=new User("v@v.com","v","b");
console.log(vaibhav.getAppleEmail);