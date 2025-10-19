import RegisterForm from '../components/RegisterForm'
import styles from './RegisterPage.module.css'

export default function RegisterPage() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Регистрация</h1>
        <p className={styles.subtitle}>Создайте новый аккаунт</p>
        <RegisterForm />
      </div>
    </main>
  )
}