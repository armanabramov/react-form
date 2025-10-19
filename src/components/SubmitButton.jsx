import styles from './SubmitButton.module.css'

export default function SubmitButton({
  children,
  disabled,
  buttonRef,
  ...restProps
}) {
  return (
    <button
      type="submit"
      className={styles['submit-btn']}
      disabled={disabled}
      aria-disabled={disabled}
      ref={buttonRef}
      {...restProps}
    >
      {children}
    </button>
  )
}
