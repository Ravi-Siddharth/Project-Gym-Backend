
const mongoose = require("mongoose");

// SET SCHEMA
const SetSchema = new mongoose.Schema({
  reps: {
    type: Number,
    required: true,
    min: 1
  },
  weight: {
    type: Number,
    required: true,
    min: 0
  }
});

// EXERCISE SCHEMA
const ExerciseSchema = new mongoose.Schema({
  exerciseName: {
    type: String,
    required: true,
    trim: true
  },
  sets: {
    type: [SetSchema],
    required: true,
    validate: {
      validator: (sets) => sets.length > 0,
      message: "At least one set is required"
    }
  }
});

// WORKOUT SESSION SCHEMA
const WorkoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Chest",
        "Back",
        "Shoulder",
        "Biceps",
        "Triceps",
        "Legs",
        "Core"
      ]
    },

    sessionName: {
      type: String,
      required: true,
      trim: true
    },

    workoutDate: {
      type: Date,
      required: true
    },

    duration: {
      type: Number,
      required: true,
      min: 1
    },

    exercises: {
      type: [ExerciseSchema],
      required: true,
      validate: {
        validator: (exercises) => exercises.length > 0,
        message: "At least one exercise is required"
      }
    }
  },
  { timestamps: true }
);

const Workout = mongoose.model("Workout", WorkoutSchema);

module.exports = Workout;
