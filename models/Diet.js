
const mongoose = require("mongoose");

// MEAL SCHEMA
const MealSchema = new mongoose.Schema({
  mealType: {
    type: String,
    required: true,
    enum: [
      "Breakfast",
      "Lunch",
      "Dinner",
      "Snacks",
      "Pre-Workout",
      "Post-Workout"
    ]
  },

  foodName: {
    type: String,
    required: true,
    trim: true
  },

  quantity: {
    type: String,
    required: true
  },

  calories: {
    type: Number,
    required: true,
    min: 0
  }
});

// DIET PLAN SCHEMA
const DietSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    planName: {
      type: String,
      required: true,
      trim: true
    },

    planDate: {
      type: Date,
      required: true
    },

    meals: {
      type: [MealSchema],
      required: true,
      validate: {
        validator: (meals) => meals.length > 0,
        message: "At least one meal is required"
      }
    }
  },
  { timestamps: true }
);

const Diet = mongoose.model("Diet", DietSchema);

module.exports = Diet;
