import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    purpose: {
        type: String,
        enum: ["verification", "forgot"],
        default: "verification"
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300 // 🔥 auto delete after 5 minutes
    }
});

export const Otp = mongoose.model("Otp", otpSchema);