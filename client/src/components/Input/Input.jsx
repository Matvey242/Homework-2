import styles from './input.module.css'

function Input({ type, placeholder, onChange, value }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      className={styles['Input']}
      onChange={onChange}
    />
  )
}

export default Input