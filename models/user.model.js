import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  mobile: String,

  role: {
    type: String,
    enum: ["user", "admin", "owner", "driver"], // allowed roles
    default: "user" // default role
  },

  isEmailVerified: {
    type: Boolean,
    default: false
  },
  profileImage: String,
  address: {
    city: String,
    state: String,
    pincode: String
  },
  bio: String,

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;