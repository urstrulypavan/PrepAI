import User from "../models/User.js";

const getMe = async (req, res) => {
    const user = await User.findById(req.user.id);

    if(!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    return res.status(200).json({
        success: true,
        user,
    });
}

export default getMe;