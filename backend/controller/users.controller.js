const db = require("../models");
const UserModel = db.UserModel;

const getAllUser = async (req, res) => {
    try{
        const user = await UserModel.findAll({
            where: {
                role: "user"
              }
        });
        res.status(201).json({ message: "User created successfully", user });
    }catch(error){
        return res.status(500).json({error: "internal server error"+error})
    }
};

module.exports = { getAllUser };
