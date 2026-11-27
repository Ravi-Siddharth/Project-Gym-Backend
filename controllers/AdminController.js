
const User = require("../models/User");
const Workout = require("../models/Workout");
const Diet = require("../models/Diet");

// GET ADMIN DASHBOARD - USERS WITH INDIVIDUAL COUNTS
const getAdminDashboard = async (req, res) => {
  try {
    const users = await User.find({ role: "user" })
      .select("-password -resetOtp -resetOtpExpiry")
      .sort({ createdAt: -1 });

    const usersWithCounts = await Promise.all(
      users.map(async (user) => {
        const workoutCount = await Workout.countDocuments({
          user: user._id
        });

        const dietPlanCount = await Diet.countDocuments({
          user: user._id
        });

        return {
          ...user.toObject(),
          workoutCount,
          dietPlanCount
        };
      })
    );

    res.status(200).json({
      message: "Admin dashboard fetched successfully",
      users: usersWithCounts
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin dashboard",
      error: error.message
    });
  }
};

// GET COMPLETE DETAILS OF ONE USER
const getUserDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    const user = await User.findOne({
      _id: id,
      role: "user"
    }).select("-password -resetOtp -resetOtpExpiry");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const workouts = await Workout.find({ user: id })
      .sort({ workoutDate: -1 });

    const diets = await Diet.find({ user: id })
      .sort({ planDate: -1 });

    res.status(200).json({
      message: "User details fetched successfully",
      user,
      workoutCount: workouts.length,
      dietPlanCount: diets.length,
      workouts,
      diets
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user details",
      error: error.message
    });
  }
};

// DELETE USER AND THEIR RECORDS
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    const user = await User.findOne({
      _id: id,
      role: "user"
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await Workout.deleteMany({ user: id });
    await Diet.deleteMany({ user: id });
    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "User and their workout and diet records deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete user",
      error: error.message
    });
  }
};

module.exports = {
  getAdminDashboard,
  getUserDetails,
  deleteUser
};
