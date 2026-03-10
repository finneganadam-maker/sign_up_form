const express = require("express")
const router = express.Router()

const users = {}

var statusCode = 200

router.get("/signup", (req, res) => {
    res.render("signup", { message: "" })
})

router.post("/signup", (req, res) => {
    const username = req.body.username
    const password = req.body.password

    if (!username || !password) {
        return res.render("signup", { message: "Please fill in all fields." })
    }

    if (users[username]) {
        return res.render("signup", { message: "Username already taken." })
    }

    users[username] = password
    res.render("signup", { message: "Account created! You can now login." })
})

router.get("/login", (req, res) => {
    res.render("login", { message: "" })
})

router.post("/login", (req, res) => {
    const username = req.body.username
    const password = req.body.password

    if (users[username] === password) {
        return res.redirect("/user/" + username)
    }

    res.render("login", { message: "Wrong username or password." })
})

router.get("/user/:username", (req, res) => {
    const username = req.params.username

    if (users[username]) {
        return res.render("profile", { username: username })
    }

    res.status(404).send("User not found.")
})

module.exports = router
