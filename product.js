const products=[
    {
        productId:"1",
        productName:"Vivo",
        productCategory:"Mobiles",
        productPrice:"25000",
        producctImage:"dtfyguhijokl"
    },
    {
        productId:"2",
        productName:"samsung",
        productCategory:"Mobiles",
        productPrice:"35000",
        producctImage:"sdtjfkghjlnbvcvbn"
    },
    {
        productId:"3",
        productName:"realme",
        productCategory:"Mobiles",
        productPrice:"15000",
        producctImage:"rdttykuilfghjkl"
    }
]
function getproducts(){
    return products;
}
exports.get=getproducts;
