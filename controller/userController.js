const userModel = require("../model/userModel")

const controller = {
    async createUser(req, res){
        try{
            const { Username, Age, Email, Mobile, Password } = req.body;

            const createdUser = await userModel.create({
              Username,
              Age,
              Email,
              Mobile,
              Password,
            });

            res
              .status(200)
              .json({
                status: true,
                message: "User Created Successfully",
                createdUser,
              });
        }catch(err){
            res.status(500).json({status: false, message: "Something went wrong"})
        }
    },

    async getusers(req, res){
        try{
            const users = await userModel.find()

            res.status(200).json({ status: true, data: users });
        }catch(err){
            res
              .status(500)
              .json({ status: false, message: "Something went wrong" });
        }
    }
}

module.exports = controller