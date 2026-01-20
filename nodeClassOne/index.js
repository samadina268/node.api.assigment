const path = require("node:path")
const fs = require("node:fs")
const EventEmitter = require("node:events")
const add = require("./sum")
const http = require("node:http")


console.log(add.sub)





// to find the dirname or file name
__dirname, __filename

console.log("dir", __dirname)
console.log("file", __filename)

console.log (path.parse(__dirname))
console.log (path.parse(__filename))


// to read a file path in file system
fs.readFile("home.txt", "utf-8", (err, data)=>{
    if(err){
        console.log("There is an error", err)
    }else{
        console.log(data)
    }
})

fs.writeFile("about.txt", "my name is abubakar", "utf-8",(err,data)=>{
    if(err){
        console.log("there is an error" , err)
    }else{
        console.log("this is successful")
    }
} )

fs.writeFile("home.txt", " and you?", {flag: "a"}, (err,data)=>{
    if(err){
        console.log("there is an error" , err)
    }else{
        console.log("this is successful")
    }
} )

fs.writeFile("about.txt", ", what your name?", {flag: "a"},(err,data)=>{
    if(err){
        console.log("there is an error" , err)
    }else{
        console.log("this is successful")
    }
} )

// const events = new EventEmitter()

// events.addListener("greeting", () =>{
//     console.log("hello everybody!")
// })

// events.emit("greeting")

// console.log(events)



// http modules

const server = http.createServer((req,res)=>{
    if (req.url === "/"){
        res.writeHead(200, {"content-type" : "text/plain"})
        res.write("hello")
        res.end()
    }
})

server.listen(3000, ()=>"listening to port 3000...")




