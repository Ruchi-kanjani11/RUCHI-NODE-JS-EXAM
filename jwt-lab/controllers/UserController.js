import bcrypt from "bcryptjs";
import User from "../models/UserModel.js";


const UserController = {
    register: async (req, res) => {
        try {

            req.body.password = await bcrypt.hash(req.body.password, 10)

            const user = await User.insertOne(req.body);

            return res.status(200).json({ message: "User Registered Succesfully", user });

        } catch (error) {

            return res.status(500).json({ message: "Something Went Wrong!!" })

        }

    },
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ email });

            if (!user) return res.status(400).json({ message: "User not exists.." })

            const isValid = await bcrypt.compare(password, user.password)

            if (!isValid) return res.status(400).json({ message: "Password doesn't match!!" })

            return res.status(200).json({ message: "Login Success", user })

        } catch (error) {

            return res.status(500).json({ message: "Something Went Wrong!!" })

        }
    },
    deleteUser: async (req, res) => {
        try {

            const { id } = req.params;

            const data = await User.findByIdAndDelete(id, req.body, { new: true });

            return res.status(200).json({ message: "User Deleted Successfully", data })

        } catch (error) {

            return res.status(500).json({ message: "Something Went Wrong!!" })

        }
    },
    updateUser: async (req, res) => {
        try {

            const { id } = req.params;

            const data = await User.findByIdAndUpdate(id, req.body, { new: true });

            return res.status(200).json({ message: "User Updated Successfully", data })

        } catch (error) {

            return res.status(500).json({ message: "Something Went Wrong!!" })

        }
    },
    getAllUsers: async (req, res) => {
        try {

            const data = await User.find({})

            return res.status(200).json({ message: "success", data })

        } catch (error) {

            return res.status(500).json({ message: error.message })

        }
    }
}

export default UserController;












