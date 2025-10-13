abstract class TakePhoto{
    constructor(
        public cameraMode:string,
        public filter:String
    ){

    }
    abstract getSepia():void
    getReelTime():number{
        //somehting
        return 8;
    }
}



class Instagram extends TakePhoto{
    constructor(public cameraMode:string,public filter:string,public burst:number){
        super(cameraMode,filter);
    }

    getSepia(): void {
        console.log("Sepia!");
        
    }
    
}
const vk=new Instagram("test","Test",3);
vk.getReelTime();