
const Workout = require("../models/Workout");

// ADD WORKOUT
const addWorkout = async (req, res) => {
  try {
    const {
      category,
      sessionName,
      workoutDate,
      duration,
      exercises
    } = req.body;

    if (
      !category ||
      !sessionName ||
      !workoutDate ||
      !duration ||
      !Array.isArray(exercises) ||
      exercises.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all workout details"
      });
    }

    const workout = new Workout({
      user: req.user._id,
      category,
      sessionName,
      workoutDate,
      duration,
      exercises
    });

    await workout.save();

    res.status(201).json({
      message: "Workout added successfully",
      workout
    });
  } catch (error) {
    console.error("Add Workout Error:", error);

    res.status(400).json({
      message: error.message || "Failed to add workout"
    });
  }
};

// GET ALL USER WORKOUTS
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({
      user: req.user._id
    }).sort({ workoutDate: -1 });

    res.status(200).json({
      message: "Workouts fetched successfully",
      count: workouts.length,
      workouts
    });
  } catch (error) {
    console.error("Get Workouts Error:", error);

    res.status(500).json({
      message: "Failed to fetch workouts"
    });
  }
};

// GET SINGLE WORKOUT
const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found"
      });
    }

    res.status(200).json({ workout });
  } catch (error) {
    res.status(400).json({
      message: "Invalid workout ID"
    });
  }
};

// UPDATE WORKOUT
const updateWorkout = async (req, res) => {
  try {
    const {
      category,
      sessionName,
      workoutDate,
      duration,
      exercises
    } = req.body;

    const workout = await Workout.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      {
        category,
        sessionName,
        workoutDate,
        duration,
        exercises
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found"
      });
    }

    res.status(200).json({
      message: "Workout updated successfully",
      workout
    });
  } catch (error) {
    console.error("Update Workout Error:", error);

    res.status(400).json({
      message: error.message || "Failed to update workout"
    });
  }
};

// DELETE WORKOUT
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found"
      });
    }

    res.status(200).json({
      message: "Workout deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid workout ID"
    });
  }
};

module.exports = {
  addWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout
};
