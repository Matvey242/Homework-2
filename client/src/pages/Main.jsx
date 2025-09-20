import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import styles from './main.module.css'
import Input from "../components/Input/Input.jsx"
import { OnChangeEmail, OnChangeAge, OnChangeName, OnChangeGmail } from "../utils/valueSet.js"
import { register } from "../store/slices/auth/authSlice.js"
import { getAllUsers } from "../store/slices/users/usersSlice.js"
import axios from "axios"

const Main = () => {
    const dispatch = useDispatch()

    useEffect(() => {
		const fetchUsers = async () => {
			try {
				await dispatch(getAllUsers()).unwrap()
			} catch (err) {
				alert(err.message)
			}
		}
		fetchUsers()
	}, [dispatch])

    const [username, setName] = useState('')
    const [userGmail, setUserGmail] = useState('')
    const [age, setAge] = useState('')
    const [email, setEmail] = useState('')
    const { users } = useSelector(state => state.users)

    const sendMail = async () => {
        const result = await axios.post('http://localhost:3000/mail/send-email', { email: userGmail })
        return result.data
    }
    return (
        <div className={styles["container"]}>
            <div className={styles["div1"]}>
                <h2 className={styles["h2"]}><u>Пользователи</u></h2>
                <ul className={styles["list"]}>
                    {users.map(user => (
							<li key={user._id}>
								<div className={styles["li"]}>
                                    <div className={styles["liUp"]}>{user.username}, {user.age} лет</div>
                                    <div className={styles["liDown"]}>{user.email}</div>
                                </div>
							</li>
					))}
                </ul>
            </div>
            <div className={styles["line"]}></div>
            <div className={styles["div2"]}>
                <h2 className={styles["h2"]}><u>Действия</u></h2>
                <div className={styles["div2-1"]}>
                    <span className={styles["span"]}>Добавление пользователей</span>
                    <Input type='text' value={username} placeholder='Имя' onChange={(event) => OnChangeName(event, setName)} />
                    <Input type='text' value={age} placeholder='Возраст' onChange={(event) => OnChangeAge(event, setAge)} />
                    <Input type='text' value={email} placeholder='Почта' onChange={(event) => OnChangeEmail(event, setEmail)} />
                    <button onClick={() => dispatch(register({ username: username, email, age }))} className={styles["btn"]}>Добавить</button>
                </div>
                <div className={styles["div2-2"]}>
                    <span className={styles["span"]}>Высылание писем</span>
                    <Input type='text' value={userGmail} placeholder='Почта' onChange={(event) => OnChangeGmail(event, setUserGmail)} />
                    <button onClick={sendMail} className={styles["btn"]}>Отправить</button>
                </div>
            </div>
        </div>
    )
}

export default Main