// to get

const express = require("express")
const app = express()
app.use(express.json())
const Joi = require("joi")

const addFood = [
    {
        id: 1,
        FoodName: "rice",
        category: "protein",
    },
    {
        id: 2,
        FoodName: "beans",
        category: "carbohydrate",
    },
    {
        id: 3,
        FoodName: "yam",
        category: "carbohydrate",
    },
]

// for get

app.get("/", (req,res)=>{
    res.send("hello everybody")
})
 
app.get("/number", (req,res) =>{
    res.send(JSON.stringify([1,2,3,4]))
})

app.get("/list", (req,res) =>{
    const getQuery = req.query.category
    if(!getQuery){
        res.json(addFood)
    }
    const allItems = addFood.filter((each) => each.category === getQuery)
    
    if (allItems.length === 0){
       res.status(404).send(getQuery + "not found")
    }
    res.send(allItems)
})

// for post

app.post("/list", (req,res) =>{

   const Schema =  Joi.object({
      FoodName: Joi.string().min(3).max(10).required(),
      category: Joi.string().min(3).required()
   
   })

    const result = Schema.validate(req.body)

    console.log(result)

    if (result.error){
        res.status(400).json(result.error.details[0].message)
    }

    // if(!req.body.FoodName){
    //     return res.status(400).json("FoodName required")
    // }
    // if(!req.body.category){
    //     return res.status(400).json("category required")
    // }

    const newItem = {
        id: addFood.length + 1,
        FoodName: req.body.FoodName,
        category: req.body.category,
    }
    addFood.push(newItem)
    res.status(201).json(newItem)
})



app.get("/list/:id", (req,res) =>{
    const items = addFood.find(each => each.id === parseInt(req.params.id))
    if (!items){
        res.status(404).send("items not found!")
    }
    res.send(items)
})




const port = process.env.PORT || 4000
app.listen(port, () => console.log(`listening to ${port}...`))




