const express=require('express')
const mongoose=require ('mongoose')
const cors=require ('cors')
const dotenv=require('dotenv')
const userRoutes=require('./routes/userRoutes') //from a local module file . These likely define endpoints for authentication (e.g., login, register).

dotenv.config() //a module that loads environment variables from a .env file into process.env.MONGO_URI and PORT.
const app=express()

const PORT=process.env.PORT || 3000


app.use(cors()) //enables browser clients from other origins to access the API).
app.use(express.json()) //This parses incoming requests with Content-Type: application/json and sets req.body to the parsed object.
app.use(express.urlencoded({ extended: true }));

app.use('/api/user',userRoutes) // requests starting with  are forwarded to the router exported by userRoutes

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log('Connected to MongoDB'))
.catch((err)=>console.log(err))

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
