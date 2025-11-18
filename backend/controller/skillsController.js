const db = require("../models");
const SkillModel = db.Skills;   

const createSkill = async (req, res) => {
    const skill = await SkillModel.create(req.body);
    res.status(201).json({ message: "Skill created successfully", skill });
};

const getSkills = async (req, res) => {
    const skills = await SkillModel.findAll();
    res.status(200).json({ skills });
};

module.exports = { createSkill, getSkills };
