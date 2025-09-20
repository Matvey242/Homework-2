import User from "../model/UserModel.js"


export const register = async (req, res) => {
    try {
        const { username, email, age } = req.body
        const user = await User.create({ username, email, age })
        return res.status(200).json({
            _id: user._id,
            username: username,
            email: email,
            age: age
        })
    } catch (err) {
      console.log(err)
      return res.status(500).json({ message: `Ошибка регистрации: ${err.message} `})
    }
}