import dotenv from 'dotenv'
import { sendEmail } from './mailer.js'
import User from '../model/UserModel.js'

dotenv.config()

export const EmailSend =  async (req, res) => {
  try {  
    const { email } = req.body
    const users = await User.find().select('age username email')
    const usersList = users.map(user => 
      `<li>${user.username} (возраст: ${user.age}, email: ${user.email})</li>`
    ).join('')

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Новое письмо',
      html: `
        <p style="color: red;">Вот список пользователей:</p> 
        <ul style="color: green;">
          ${usersList}
        </ul>
      `
    }

    await sendEmail(mailOptions)
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
