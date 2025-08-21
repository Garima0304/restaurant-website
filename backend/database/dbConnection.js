import mongoose  from 'mongoose';

 export const dbConnection=()=>{
    mongoose
    .connect(process.env.MONGO_URI,{
        dbName:"RESTAURANT"
    } )
    .then(()=>{
        console .log("connected to database sucessfully");
    }).catch((err)=>{
        console.log(`Error while connecting to database: ${err}`);
    });
};
