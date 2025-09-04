import fortune from "./fortune.js"

function home(req, res) {
    res.render('home')
}

function about(req, res) {
    res.render('about', {fortune: fortune()})
}

function notFound(req, res) {
    res.status(404)
    res.render('404')
}

function serverError(err, req, res, next) {
    // console.error(err.message)
    res.status(500)
    res.render('500')
}

export default{
    home,
    about,
    notFound,
    serverError
}