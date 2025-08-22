import express from "express"
import {engine} from "express-handlebars"

const app = express()

const fortunes = [
    "Conquer your fears or they will conquer you",
    "Rivers need springs",
    "Do not fear what you dont know",
    "You will have a pleasant surpise",
    "Whenever possible, keep it simple"
]

app.engine("handlebars", engine())

app.set("view engine", "handlebars")
app.set('views', "./views")
app.use(express.static("./public"))

const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
    res.render("home")
})

app.get("/about", (req, res) => {
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    res.render("about", {fortune: randomFortune})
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