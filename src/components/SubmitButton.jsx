import styles from './SubmitButton.module.css'

export default function SubmitButton({
  children,
  disabled,
  ref,
  ...restProps
}) {
  return (
    <button
      type="submit"
      className={styles['submit-btn']}
      disabled={disabled}
      aria-disabled={disabled}
      ref={ref}
      {...restProps}
    >
      {children}
    </button>
  )
}
