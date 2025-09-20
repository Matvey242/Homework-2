import express from 'express'
import { getAllUsers } from '../getUsers/getUsers.js'

const router = express.Router()

router.get('/', getAllUsers)

export default router