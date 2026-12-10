import { useState } from 'react'

// Sob form er jonno common controlled input + validation logic
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const errors = validate(values)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const reset = () => {
    setValues(initialValues)
    setTouched({})
    setSubmitted(false)
  }

  const handleSubmit = (onValid) => async (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    try {
      await onValid(values)
    } finally {
      setSubmitting(false)
    }
  }

  // Input e emni spread kora jay: <input {...field('email')} />
  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] || submitted ? errors[name] : undefined,
  })

  return { values, field, handleSubmit, submitting, reset }
}
