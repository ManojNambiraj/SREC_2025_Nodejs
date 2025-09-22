const router = require("express").Router()
const userController = require("../controller/userController")

router.post("/demo", userController.createUser)
router.get("/users", userController.getusers)

module.exports = router