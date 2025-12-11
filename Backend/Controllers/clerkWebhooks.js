import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
  try {
    // 1️⃣ Ensure the Clerk secret is available
    if (!process.env.CLERK_WEBHOOK_SECRET) {
      throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable");
    }

    // 2️⃣ Extract and validate Svix headers
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    if (!headers["svix-id"] || !headers["svix-timestamp"] || !headers["svix-signature"]) {
      return res.status(400).json({ success: false, message: "Missing Svix headers" });
    }

    // 3️⃣ Verify the webhook
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // ⚠️ Important: req.body must be the **raw body**, not parsed JSON
    // If you’re using express.json(), you need to also get the raw body via middleware
    const payload = JSON.stringify(req.body);
    const event = whook.verify(payload, headers);

    // 4️⃣ Extract data and type
    const { data, type } = req.body;

    const userData = {
      _id: data.id,
      email: data.email_addresses[0].email_address,
      username: `${data.first_name || " "} ${data.last_name || ""}`.trim(),
      image: data.image_url,
    };

    // 5️⃣ Handle different webhook event types
    switch (type) {
      case "user.created":
        await User.create(userData);
        break;

      case "user.updated":
        await User.findByIdAndUpdate(data.id, userData, { new: true, upsert: true });
        break;

      case "user.deleted":
        await User.findByIdAndDelete(data.id);
        break;

      default:
        console.log(`Unhandled Clerk webhook type: ${type}`);
        break;
    }

    res.json({ success: true, message: "Webhook received" });
  } catch (error) {
    console.error("Webhook error:", error.message);
    res.status(400).json({ success: false, message: error.message });
  }
};

export default clerkWebhooks;
