const express=require('express')
const app=express()
const port=5500

app.use(express.json());
app.use(express.urlencoded({extended:true}));

const userRoute=require('./Routes/userRoute');
app.use('/api',userRoute)






app.listen(port,()=>{
    console.log(`App is running at ${5500}`)
})