let cl=console.log;
console.log('first node think');
//const http=require('http');
const cors=require('cors')
const express=require('express');
const app=express();
app.use(cors());
const { json } = require("body-parser");
//const json=require('json');


let users=[{
        disc: "best",
        name: "tanhaji",
        rate: "5",
        id:"1"
    },
{
        disc: "best",
        name: "razi",
        rate: "4",
        id:"2"
       
    }]

    const PORT=3000;
    //Get-url=loaclhost://3000/api/users

   /* const server=http.createServer((req,res)=>{
        if(req.url==="api/users"&& req.method==="GET"){
            req.writeHead(200,{
                'Conent-type':'application/json'
            } )
            return res.end(users);
        }
            
    })*/

app.get('/api/users',(req,res)=>{
  res.status(200).json(users);
})

cl(users)

app.get('/api/users/:id',(req,res)=>{
    let id=req.params.id;
    let ob=users.find(u=>u.id===id);

    if(!ob){
        res.status(404).json({
            success:false,
            error:{
                code:'USER_NOT_FOUND'
            }
        })
    }
    res.status(200).json(ob);
})

app.post('/api/users',(req,res)=>{
    let ob=(req.body);

     if(!ob){
        res.status(404).json({
            success:false,
            error:{
                code:'DATA NOT POSTED'
            }
        })
    }
     res.status(201).json(ob);
    
})


   app.listen(PORT,()=>{
    cl(`application is running on ${PORT}`)
   })


