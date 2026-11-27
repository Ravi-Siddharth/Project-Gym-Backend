
const Diet = require("../models/Diet");

// ADD DIET PLAN
const addDiet = async (req, res) => {
  try {
    const { planName, planDate, meals } = req.body;

    if (
      !planName ||
      !planDate ||
      !Array.isArray(meals) ||
      meals.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all diet plan details"
      });
    }

    const diet = new Diet({
      user: req.user._id,
      planName,
      planDate,
      meals
    });

    await diet.save();

    res.status(201).json({
      message: "Diet plan added successfully",
      diet
    });
  } catch (error) {
    console.error("Add Diet Error:", error);

    res.status(400).json({
      message: error.message || "Failed to add diet plan"
    });
  }
};

// GET ALL DIET PLANS
const getDiets = async (req, res) => {
  try {
    const diets = await Diet.find({
      user: req.user._id
    }).sort({ planDate: -1 });

    res.status(200).json({
      message: "Diet plans fetched successfully",
      count: diets.length,
      diets
    });
  } catch (error) {
    console.error("Get Diets Error:", error);

    res.status(500).json({
      message: "Failed to fetch diet plans"
    });
  }
};

// GET SINGLE DIET PLAN
const getDietById = async (req, res) => {
  try {
    const diet = await Diet.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!diet) {
      return res.status(404).json({
        message: "Diet plan not found"
      });
    }

    res.status(200).json({ diet });
  } catch (error) {
    res.status(400).json({
      message: "Invalid diet plan ID"
    });
  }
};

// UPDATE DIET PLAN
const updateDiet = async (req, res) => {
  try {
    const { planName, planDate, meals } = req.body;

    const diet = await Diet.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      {
        planName,
        planDate,
        meals
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!diet) {
      return res.status(404).json({
        message: "Diet plan not found"
      });
    }

    res.status(200).json({
      message: "Diet plan updated successfully",
      diet
    });
  } catch (error) {
    console.error("Update Diet Error:", error);

    res.status(400).json({
      message: error.message || "Failed to update diet plan"
    });
  }
};

// DELETE DIET PLAN
const deleteDiet = async (req, res) => {
  try {
    const diet = await Diet.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!diet) {
      return res.status(404).json({
        message: "Diet plan not found"
      });
    }

    res.status(200).json({
      message: "Diet plan deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid diet plan ID"
    });
  }
};

module.exports = {
  addDiet,
  getDiets,
  getDietById,
  updateDiet,
  deleteDiet
};
