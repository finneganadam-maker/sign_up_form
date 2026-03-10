const express = require("express")
const path = require("path")

const app = express()
const usersRouter = require("./routes/users")

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: false }))

app.get("/", (req, res) => {
    res.render("home")
})

app.use(usersRouter)

app.listen(3001)