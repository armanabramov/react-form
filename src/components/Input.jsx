import styles from './Input.module.css'

export default function Input({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  autoComplete,
  inputRef,
  ...restProps
}) {
  return (
    <div className={styles['input-row']}>
      <label htmlFor={id} className={styles['input-label']}>{label}</label>
      <input
        id={id}
        className={`${styles['input-field']} ${error ? styles['input-invalid '] : ''}`}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        ref={inputRef}
        {...restProps}
      />
      {error && (
        <div id={`${id}-error`} className={styles['input-error']} role="alert">
          {error}
        </div>
      )}
    </div>
  )
}
