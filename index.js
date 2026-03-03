let http = require("http");

http.createServer((req,res)=>{
    res.end("hello node js")
}).listen(3000,()=>{
    console.log("servsr is runing");
})