import Hotel from "../models/Hotel.js";
import User from "../models/User.js";

export const registerHotel = async (req, res) => {
  try {
    const { name, address, contact, city } = req.body;
    const owner = req.user._id; // ✅ fixed lowercase
console.log(owner)
    // Check if this owner already registered a hotel
    const hotel = await Hotel.findOne({ owner });
    if (hotel) {
      return res.json({ success: false, message: "Hotel Already Registered" });
    }

    // Create a new hotel
    await Hotel.create({ name, address, contact, city ,owner});

    // Update the user's role
    await User.findByIdAndUpdate(owner, { role: "hotelOwner" }); // ✅ also fixed typo "hotelOnwer"

    res.json({ success: true, message: "Hotel Registered Successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
