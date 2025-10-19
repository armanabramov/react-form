import React, { useEffect , useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import Input from './Input'
import SubmitButton from './SubmitButton'
import styles from './RegisterForm.module.css'

const schema = yup.object({
  email: yup.string().required('Email обязателен').email('Неверный формат email'),
  password: yup
    .string()
    .required('Пароль обязателен')
    .min(8, 'Пароль должен быть не менее 8 символов'),
  confirm: yup
    .string()
    .required('Подтвердите пароль')
    .oneOf([yup.ref('password')], 'Пароли не совпадают'),
}).required()

export default function RegisterForm() {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      confirm: '',
    },
  });

  const buttonRef = useRef(null)

  useEffect(() => {
		if (isValid && buttonRef.current) {
			buttonRef.current.focus();
		}
	}, [isValid]);
  
  const onSubmit = (data) => {
    console.log('Данные формы:', data)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="example@mail.com"
            error={errors.email ? errors.email.message : ''}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            autoComplete="email"
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <Input
            id="password"
            label="Пароль"
            type="password"
            placeholder="Минимум 8 символов"
            error={errors.password ? errors.password.message : ''}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            autoComplete="new-password"
          />
        )}
      />

      <Controller
        name="confirm"
        control={control}
        render={({ field }) => (
          <Input
            id="confirm"
            label="Повтор пароля"
            type="password"
            placeholder="Повторите пароль"
            error={errors.confirm ? errors.confirm.message : ''}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            autoComplete="new-password"
          />
        )}
      />

      <div className={styles.formActions}>
        <SubmitButton buttonRef={buttonRef} disabled={!isValid}>
          Зарегистрироваться
        </SubmitButton>
      </div>
    </form>
  )
}
