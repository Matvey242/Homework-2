export const OnChangeName = (event, setName) => {
  const value = event.target.value
  setName(value)
}

export const OnChangeEmail = (event, setEmail) => {
  const value = event.target.value
  setEmail(value)
}

export const OnChangeAge = (event, setAge) => {
  const value = event.target.value
  setAge(value)
}

export const OnChangeGmail = (event, setUserGmail) => {
  const value = event.target.value
  setUserGmail(value)
}