const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../models");
const UserModel = db.UserModel;

const register = async (req, res) => {
    try{

 
    const { name, email, password, role } = req.body;
    const hash = await bcrypt.hash(password, 10);

    const user = await UserModel.create({ name, email, password: hash, role });
    res.status(201).json({ message: "User created successfully", user });
}catch(error){
    return res.status(500).json({error: "internal server error"+error})
}
};

 const login = async (req, res) => {

    try{
    const { email, password } = req.body;

    const user = await UserModel.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({ token, user });
    }catch(error){
        return res.status(500).json({error: "internal server error"+error})
    }

};


module.exports = { register, login };
