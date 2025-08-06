var http= require('http');
var users= require('./user');
var productlist=users.get();
const server=http.createServer((req,res)=>{
  res.writeHead(200,'content-type','text/json'); 
   if(req.url=="/user" && req.method=="GET"){
        res.end(JSON.stringify(productlist))
    }
    else if(req.url=="/login" &&req.method=="POST"){
    let check=""
     req.on('data',(Chunk)=>{
            check+=Chunk;
        })
      req.on('end',()=>{
        const loginuser=JSON.parse(check);
        const userlist=users.get();
        const user=userlist.find((e)=>e.username==loginuser.username);
        console.log(user)
        if(user &&user.password==loginuser.password){
            res.end(JSON.stringify("Login Successfully"))
        }
        else{
            res.end(JSON.stringify("Login failed"))
        }
        
      });
    }
    
})
var port=4300;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})