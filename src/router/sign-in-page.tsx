import { Link, useLocation } from 'react-router-dom'
import SignInForm from '../forms/sign-in-form'
import ROUTER_PATHS from '../constants/router-paths'

export default function SignInPage() {
  const { state } = useLocation()

  return (
    <div className="mx-auto max-w-2xl">
      <SignInForm />

      <Link
        to={{ pathname: ROUTER_PATHS.signUp }}
        state={state}
      >
        sing-up
      </Link>
    </div>
  )
}
