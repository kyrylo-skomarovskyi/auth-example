import { Link, useLocation } from 'react-router-dom'
import SignUpForm from '../forms/sign-up-form'
import ROUTER_PATHS from '../constants/router-paths'

export default function SignUpPage() {
  const { state } = useLocation()

  return (
    <div>
      <SignUpForm />

      <Link
        to={{ pathname: ROUTER_PATHS.signIn }}
        state={state}
      >
        sing-in
      </Link>
    </div>
  )
}
