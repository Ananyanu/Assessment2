const express=require('express')
const app=express()
const router=express.Router()

let images=[{
    id:1,
    imageName:"Flower",
    imageUrl:"34566",
    imagedetails:"beautiful flower"

},
{
    id:2,
    imageName:"Mern",
    imageUrl:"1234",
    imagedetails:"full stack development"
},
{
    id:3,
    imageName:"Python",
    imageUrl:"2345",
    imagedetails:"sdfghjk"
}]
router.get('/',(req,res)=>{
    res.json(images)
})

router.get('/:id',(req,res)=>{
    const userId=parseInt(req.params.id)
    const filteredData=images.find(user=> user.id===userId)
    res.json(filteredData)
})

router.post('/',(req,res)=>{
    const newImage=req.body;
    images.push(newImage);
    res.json(newImage)
});


router.put('/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const updatedUser=req.body;
    const user=images.find(user=>user.id===userId);
    if(user){
        Object.assign(user,updatedUser)
        res.status(200).send({message:"updated successfully", data:updatedUser})
    }else{
        res.status(401).send("user not found")
    }
});

router.delete('/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const index=images.findIndex(user=>user.id===userId)
    if(index!==-1){
        images.splice(index,1)
        res.send("Deleted Successfully")
    }else{
        res.status(401).send({message:"deletion not happened"})
    }
});

module.exports=router;
   






    

    

