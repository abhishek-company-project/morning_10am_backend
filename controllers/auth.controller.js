
import User from "../models/user.model.js";
import { Otp } from "../models/otp.model.js";
import { generateToken } from "../utils/jwtUtil.js";
import bcrypt from "bcrypt";

export const Signup = async (req, res) => {
    try {
        const { username, email, password, mobile, role } = req.body;

        if (!email || !mobile || !password || !username || !role) {
            return res.json({
                message: "all field are required"
            });
        }

        const existuser = await User.findOne({ email });

        if (existuser) {
            return res.json({
                message: "this email is already exist",
                status: "failed"

            });
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const newuser = new User({
            name: username,
            email,
            password: hashedPassword,
            mobile,
            role
        });

        await newuser.save();

        return res.json({
            message: "data submitted successfully",
            status: "success",
            newuser
        });

    } catch (error) {
        return res.json({
            message: "server error",
            error: error.message
        });
    }
};


export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({
                message: "all field are required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({
                message: "email and password are invalid",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        var token = generateToken(user)

        return res.json({
            message: "login successfully",
            token,
            user,
            data: `welcome ${user.name} , to my website`
        });

    } catch (error) {
        return res.json({
            message: "server error",
            error: error.message
        });
    }
};


export const sendOtp = async (req, res) => {
    try {
        const { email, purpose } = req.body;

        if (!email) {
            return res.json({ message: "Email required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "User not found" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Delete old OTP (optional but good practice)
        await Otp.deleteMany({ email });

        await Otp.create({
            email,
            otp,
            purpose
        });

        console.log("OTP:", otp); // remove in production

        return res.json({
            message: "OTP sent successfully"
        });

    } catch (error) {
        return res.json({
            message: "Server error",
            error: error.message
        });
    }
};

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp, purpose } = req.body;

        if (!email || !otp || !purpose) {
            return res.json({
                message: "Email ,purpose and OTP required"
            });
        }

        const otpRecord = await Otp.findOne({ email, otp, purpose });

        if (!otpRecord) {
            return res.json({
                message: "Invalid or expired OTP"
            });
        }

        // OTP is valid → delete it (one-time use)
        await Otp.deleteOne({ _id: otpRecord._id });

        // Mark user verified (optional)
        await User.findOneAndUpdate(
            { email },
            { isEmailVerified: true }
        );

        return res.json({
            message: "OTP verified successfully"
        });

    } catch (error) {
        return res.json({
            message: "Server error",
            error: error.message
        });
    }
};

export const GetAllUser = async (req, res) => {
    try {

        const alluser = await User.find()

        if (!alluser) {
            return res.json({
                message: "users not found"
            })
        }

        return res.json({
            message: "all user",
            data: alluser
        })

    }
    catch (error) {
        return res.json({
            message: "server error",
            error: error.message
        })
    }
}

export const GetUserById = async (req, res) => {
    try {

        const { id } = req.user

        const user = await User.findOne({ _id: id })

        if (!user) {
            return res.json({
                message: "users not found"
            })
        }

        return res.json({
            message: "all user",
            data: user
        })

    }
    catch (error) {
        return res.json({
            message: "server error",
            error: error.message
        })
    }
}


export const DeleteUserById = async (req, res) => {
    try {

        const { id } = req.params

        const user = await User.findByIdAndDelete({ _id: id })

        if (!user) {
            return res.json({
                message: "user not find"
            })
        }


        return res.json({
            message: "user delete successfully",
        })

    }
    catch (error) {
        return res.json({
            message: "server error",
            error: error.message
        })
    }
}


export const UpdateUserById = async (req, res) => {
    try {

        const { id } = req.params
        const { name, email } = req.body;

        const user = await User.findByIdAndUpdate({ _id: id }, { name, email }, { new: true })

        if (!user) {
            return res.json({
                message: "user not find"
            })
        }


        return res.json({
            message: "user updated successfully",
            data: user
        })

    }
    catch (error) {
        return res.json({
            message: "server error",
            error: error.message
        })
    }
}


// Complete Profile API
export const completeProfile = async (req, res) => {
    try {
        const userId = req.user.id; // assuming auth middleware sets req.user

        const { city, state, pincode, bio, profileImage } = req.body;
        // const profileImage = req.file ? req.file.path : null; // if using multer

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                address: {
                    city,
                    state,
                    pincode
                },
                bio,
                profileImage // only update if provided
            },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile completed successfully",
            data: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });
    }
};