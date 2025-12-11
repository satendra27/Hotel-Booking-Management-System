import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    // Clerk injects req.auth when middleware is active
    const { userId } = req.auth();

    console.log("Clerk user ID:", userId);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }else{
const user = await User.findById(userId);
req.user = user
next();
    }

    // Find user by Clerk ID, not Mongo _id
    


    // if (!user) {
    //   return res.status(404).json({
    //     success: false,
    //     message: "User not found",
    //   });
    // }

    // req.user = user; // attach user to request
    // console.log("Authenticated user:", req.user.email);

    // next();
  } catch (error) {
    console.error("Protect middleware error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error in authentication",
    });
  }
};
