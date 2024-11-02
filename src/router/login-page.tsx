import { ComponentProps, useRef } from 'react'
import useSignInMutation from '../libs/query/use-sign-in-mutation'

type FormProps = ComponentProps<'form'>
// suggestions: use react-hook-form, @hookform/devtools, and zod

export default function LoginForm() {
  const usernameRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const { isPending, mutate } = useSignInMutation()

  const onSubmit: FormProps['onSubmit'] = (event) => {
    event.preventDefault()
    const username = usernameRef.current?.value
    const password = passwordRef.current?.value

    if (!username || !password) return

    mutate({ email: username, password })
  }


  return (
    <div className="gr-3x3">
      <form onSubmit={onSubmit} className="card gr-item-c-010 gr-item-r-010">
        <label htmlFor="username">Username:</label>

        <input ref={usernameRef} name="username"/><br/>

        <label htmlFor="password">Password:</label>

        <input ref={passwordRef} type="password" name="password"/><br/>

        <button
          type="submit"
          disabled={isPending}
        >
          Sign in
        </button>
      </form>
    </div>
  )
}
