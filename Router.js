
const express = require("express");
const router = express.Router();

// AUTH CONTROLLER
const {
  register,
  login,
  forgotPassword,
  verifyOtp,
  resetPassword
} = require("./controllers/AuthController");

// MIDDLEWARE
const {
  verifyToken,
  verifyUser,
  verifyAdmin
} = require("./middleware/AuthMiddleware");

// USER CONTROLLERS
const {
  addWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout
} = require("./controllers/WorkoutController");

const {
  addDiet,
  getDiets,
  getDietById,
  updateDiet,
  deleteDiet
} = require("./controllers/DietController");

const {
  getProfile,
  updateProfile,
  uploadProfilePicture
} = require("./controllers/ProfileController");

const upload = require("./middleware/Upload");

// ADMIN CONTROLLER
const {
  getAdminDashboard,
  getUserDetails,
  deleteUser
} = require("./controllers/AdminController");


// ===================================
// AUTH ROUTES
// ===================================

router.post("/auth/register", register);
router.post("/auth/login", login);
router.post("/auth/forgot-password", forgotPassword);
router.post("/auth/verify-otp", verifyOtp);
router.post("/auth/reset-password", resetPassword);


// ===================================
// USER ROUTES
// ===================================

// WORKOUT ROUTES
router.post("/user/workouts", verifyToken, verifyUser, addWorkout);
router.get("/user/workouts", verifyToken, verifyUser, getWorkouts);
router.get("/user/workouts/:id", verifyToken, verifyUser, getWorkoutById);
router.put("/user/workouts/:id", verifyToken, verifyUser, updateWorkout);
router.delete("/user/workouts/:id", verifyToken, verifyUser, deleteWorkout);

// DIET ROUTES
router.post("/user/diets", verifyToken, verifyUser, addDiet);
router.get("/user/diets", verifyToken, verifyUser, getDiets);
router.get("/user/diets/:id", verifyToken, verifyUser, getDietById);
router.put("/user/diets/:id", verifyToken, verifyUser, updateDiet);
router.delete("/user/diets/:id", verifyToken, verifyUser, deleteDiet);

// PROFILE ROUTES
router.get("/user/profile", verifyToken, verifyUser, getProfile);
router.put("/user/profile", verifyToken, verifyUser, updateProfile);

router.put(
  "/user/profile-picture",
  verifyToken,
  verifyUser,
  upload.single("file"),
  uploadProfilePicture
);


// ===================================
// ADMIN ROUTES
// ===================================

router.get(
  "/admin/dashboard",
  verifyToken,
  verifyAdmin,
  getAdminDashboard
);

router.get(
  "/admin/users/:id",
  verifyToken,
  verifyAdmin,
  getUserDetails
);

router.delete(
  "/admin/users/:id",
  verifyToken,
  verifyAdmin,
  deleteUser
);


// ===================================
// TEST ROUTES
// ===================================

router.get("/user/profile-test", verifyToken, verifyUser, (req, res) => {
  res.status(200).json({
    message: "User authentication successful",
    user: req.user
  });
});

router.get("/admin/test", verifyToken, verifyAdmin, (req, res) => {
  res.status(200).json({
    message: "Welcome Admin!"
  });
});


module.exports = router;
