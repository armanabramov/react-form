import React, { useState, useRef } from 'react'
import Input from './Input'
import SubmitButton from './SubmitButton'
import styles from './RegisterForm.module.css'

export default function RegisterForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [confirmError, setConfirmError] = useState('')

  const submitRef = useRef(null)

  const validateEmail = (value) => {
    if (!value) return 'Email обязателен'
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(value) ? '' : 'Неверный формат email'
  }

  const validatePassword = (value) => {
    if (!value) return 'Пароль обязателен'
    if (value.length < 8) return 'Пароль должен быть не менее 8 символов'
    return ''
  }

  const validateConfirm = (value, pwd) => {
    if (!value) return 'Подтвердите пароль'
    return value === pwd ? '' : 'Пароли не совпадают'
  }

  const isFormValidFor = (emailVal, pwdVal, confVal, eErr, pErr, cErr) => {
    return (
      !eErr &&
      !pErr &&
      !cErr &&
      emailVal.trim() !== '' &&
      pwdVal.trim() !== '' &&
      confVal.trim() !== ''
    )
  }

  const focusIfValid = (eMail, pwd, conf, eErr, pErr, cErr) => {
    if (isFormValidFor(eMail, pwd, conf, eErr, pErr, cErr) && submitRef.current) {
      submitRef.current.focus()
    }
  }

  const onEmailChange = (e) => {
    const newEmail = e.target.value
    const eErr = validateEmail(newEmail)
    const pErrNow = validatePassword(password)
    const cErrNow = validateConfirm(confirm, password)

    setEmail(newEmail)
    setEmailError(eErr)
    setPasswordError(pErrNow)
    setConfirmError(cErrNow)

    focusIfValid(newEmail, password, confirm, eErr, pErrNow, cErrNow)
  }

  const onPasswordChange = (e) => {
    const newPwd = e.target.value
    const pErr = validatePassword(newPwd)
    const cErr = validateConfirm(confirm, newPwd)
    const eErrNow = validateEmail(email)

    setPassword(newPwd)
    setPasswordError(pErr)
    setConfirmError(cErr)
    setEmailError(eErrNow)

    focusIfValid(email, newPwd, confirm, eErrNow, pErr, cErr)
  }

  const onConfirmChange = (e) => {
    const newConf = e.target.value
    const cErr = validateConfirm(newConf, password)
    const eErrNow = validateEmail(email)
    const pErrNow = validatePassword(password)

    setConfirm(newConf)
    setConfirmError(cErr)
    setEmailError(eErrNow)
    setPasswordError(pErrNow)

    focusIfValid(email, password, newConf, eErrNow, pErrNow, cErr)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const finalEmailErr = validateEmail(email)
    const finalPwdErr = validatePassword(password)
    const finalConfErr = validateConfirm(confirm, password)

    setEmailError(finalEmailErr)
    setPasswordError(finalPwdErr)
    setConfirmError(finalConfErr)

    if (!isFormValidFor(email, password, confirm, finalEmailErr, finalPwdErr, finalConfErr)) {
      return
    }

    console.log('Данные формы:', { email: email.trim(), password })
  }

  const isFormValid =
    !emailError &&
    !passwordError &&
    !confirmError &&
    email.trim() !== '' &&
    password.trim() !== '' &&
    confirm.trim() !== ''

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Input
        id="email"
        label="Email"
        type="email"
        value={email}
        onChange={onEmailChange}
        onBlur={() => setEmailError(validateEmail(email))}
        placeholder="example@mail.com"
        error={emailError}
        autoComplete="email"
      />

      <Input
        id="password"
        label="Пароль"
        type="password"
        value={password}
        onChange={onPasswordChange}
        onBlur={() => setPasswordError(validatePassword(password))}
        placeholder="Минимум 8 символов"
        error={passwordError}
        autoComplete="new-password"
      />

      <Input
        id="confirm"
        label="Повтор пароля"
        type="password"
        value={confirm}
        onChange={onConfirmChange}
        onBlur={() => setConfirmError(validateConfirm(confirm, password))}
        placeholder="Повторите пароль"
        error={confirmError}
        autoComplete="new-password"
      />

      <div className={styles.formActions}>
        <SubmitButton
          ref={submitRef}
          disabled={!isFormValid}
        >
          Зарегистрироваться
        </SubmitButton>
      </div>
    </form>
  )
}
