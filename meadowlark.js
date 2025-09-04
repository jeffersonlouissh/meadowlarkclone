import express from "express"
import {engine} from "express-handlebars"
import fortune from "./lib/fortune.js";
import handlers from "./lib/handlers.js"

const app = express()
const port = process.env.PORT || 3000;

app.engine("handlebars", engine())

app.set("view engine", "handlebars")
app.set('views', "./views")
app.use(express.static("./public"))


app.get('/', handlers.home)
app.get("/about", handlers.about)
app.use(handlers.notFound)
app.use(handlers.serverError)


app.listen(port, () => {
    console.log(
        `Express started on port ${port}`
    )
})