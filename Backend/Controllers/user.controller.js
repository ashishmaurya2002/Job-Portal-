import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/dataUri.js";

export const register = async (req, res) => {
  try {
    const file = req.file;
    const { fullName, email, phoneNumber, password, role } = req.body;
    console.log(fullName, email, phoneNumber, password, role )
    if (!fullName || !email || !password || !phoneNumber || !role) {
      return res.status(400).json({
        message: '"All fields are required"',
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "already existed email",
        success: false,
      });
    } 

    const hashedPasssword = await bcrypt.hash(password, 10);
let profilePhoto = "";

if (file) {
    const fileUri = getDataUri(file);
    const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    profilePhoto = cloudResponse.secure_url;
}
    await User.create({
      fullName,
      email,
      phoneNumber,
      password: hashedPasssword,
      role,
  profile: {
 profilePhoto: file?.path || "",
   },
    });
console.log("User saved");     // change this after 

    return res.status(201).json({
      message: "Account created Successfuly",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({
        message: "enter your details",
        success: false,
      });
    }

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "incorrect password",
        sucess: false,
      });
    }

    if (role != user.role) {
      return res.status(400).json({
        message: `Account doesn't exist with this role`,
        sucess: false,
      });
    }
    const tokenData = {
      userId: user._id,
    };
    const token = await jwt.sign(tokenData, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    user = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
      })
      .json({
        message: `Welcome  ${user.fullName}`,
        success: true,
        user,
      });
  } catch (error) {
    console.log(error);
  }
};

export const logout = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "Loged out successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updateProfile = async (req, res) => {
  try {
     
    const { fullName, email, phoneNumber, bio, skill } = req.body;
    const file = req.file;
    

    const userId = req.id;
    let user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({
        message: "User not found",
        success: false,
      });
    }

    let skillsArray;

    if (skill) {
      skillsArray = skill.split(",");
    }

    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (bio) user.profile.bio = bio;
    if (skill) user.profile.skill = skillsArray;
if (file) {
    const fileUri = getDataUri(file);
    const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
        resource_type: "raw", // for PDF files
    });

    user.profile.resume = cloudResponse.secure_url;
    user.profile.resumeOriginalName = file.originalname;
}
    await user.save();

    user = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res.status(200).json({
      message: "Profile Updated",
      success: true,
        user,

    });
  } catch (error) {
    console.log(error);
  }
};
