var http=require('http');
var products=require('./product');
var productlist=products.get();
const server=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','application/json');
    if(req.url=="/home" && req.method=="GET"){
        res.end("welcome home")
    }
    else if(req.url=="/products" && req.method=="GET"){
        res.end(JSON.stringify(productlist))
    }
    else if(req.url=="/sortbyName" && req.method=="GET"){
        const a=productlist.sort((a,b)=>a.productName.localeCompare(b.productName));
        res.end(JSON.stringify(a));
    }

    else if(req.url=="/addproducts" && req.method=="POST"){
        let newproduct="";
        req.on('data',(Chunk)=>{
            newproduct+=Chunk;
        })
        req.on('end',()=>{
            productlist.push(JSON.parse(newproduct));
              res.end("product added sucessfully");
        })
    }

    else if(req.url.startsWith("/product/") && req.method=="DELETE")
    {
        let id=req.url.split('/')[2];
        const index=productlist.findIndex(e=>e.productId)
        if(index!=-1){
            productlist.splice(index,1)
            res.end("element deleted")
        }
        else{
            res.end("product not found")
        }
    }
    else if(req.url.startsWith("/product/") && req.method=="PUT"){
        let id=req.url.split('/')[2];
        let newdata="";
        req.on('data',(Chunk)=>{
            newdata+=Chunk;
        })
        req.on('end',()=>{
         let uppdateproduct=JSON.parse(newdata);
         const index=productlist.findIndex(e=>e.productId)
         if(index!=-1){
            productlist.splice(index,1,uppdateproduct)
            res.end("element updated")
         } 
         else{
            res.end("product not found")
         }
        })
    }
    else if(req.url=="/price" && req.method=="GET"){
        const productlist=products.get();
        const a=productlist.filter(e=>e.productPrice>=20000);
        res.end(JSON.stringify(a))
    }
    
      
    
})
    

var port=4301;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})