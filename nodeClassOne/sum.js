function add(){
    return "my name is Abubakar Abdulsamd and this is my first node.js class"
}

function sub(){
    return `This is everything about me ${add()}`
}

console.log(add())
console.log(sub())

module.exports = {add, sub}