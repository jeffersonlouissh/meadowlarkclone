import express from "express"
import path from 'path'
import fs from 'fs'
import {engine} from "express-handlebars"


const app = express()

app.engine("handlebars", engine())

app.set("view engine", "handlebars")
app.set('views', "./views")

const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
    res.render("home")
})

app.get("/about", (req, res) => {
    res.render("about")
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