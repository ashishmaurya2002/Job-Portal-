import mongoose from 'mongoose';

const ConnectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongodb is connected");
    }catch(error){
        console.error(`Mongodb not Connected ${error}`)
    }
}


export default  ConnectDB;