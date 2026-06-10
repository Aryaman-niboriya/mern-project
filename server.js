require("dotenv").config()
const app = require("./src/app")

app.listen(3004,()=>{
    console.log("server is live on port 3004")
})