import User from "../model/UserModel.js"

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        return res.json(users)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: `Ошибка при получении пользователей: ${err.message}` })
    }
}