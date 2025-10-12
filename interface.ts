interface User{
    readonly dbId:number
    email:string,
    userId:number,
    googleId?:string,
    // startTrail:()=>string
    startTrail():string,
    getCoupon(couponname:string,off:number):number

}

interface User{
    githubToken?:string
}




interface Admin extends User{
    role:"admin" | "ta" | "learner"
}

const vaibhav:Admin={
    dbId:22,

    email:"v@v.com",
    githubToken:"github",
    userId:123,
    role:"admin",
    startTrail:()=> {
        return "trail started";
    },
    getCoupon:(couponname:"buy 1 get 1 free",off:10)=>{
        return 10;
    }
}

vaibhav.email="v@vk.com"
// vaibhav.dbId=12; //not allowed





