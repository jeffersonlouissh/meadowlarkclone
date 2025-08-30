import express from "express"
import {engine} from "express-handlebars"
import fortune from "./lib/fortune.js";

const app = express()
const port = process.env.PORT || 3000;

app.engine("handlebars", engine())

app.set("view engine", "handlebars")
app.set('views', "./views")
app.use(express.static("./public"))


app.get('/', (req, res) => {
    res.render("home")
})

app.get("/about", (req, res) => {
    res.render("about", {fortune: fortune()})
})

app.use((req, res) => {
    res.status(404)
    res.render('404')
})

app.use((err, req, res, next) => {
    console.log(err.message)
    res.status(500)
    res.render("500")
})
app.listen(port, () => {
    console.log(
        `Express started on port ${port}`
    )
})