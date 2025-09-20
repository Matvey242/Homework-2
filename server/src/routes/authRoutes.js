import express from 'express'
import { register } from '../register/register.js'

const router = express.Router()

router.post('/register', register)

export default router