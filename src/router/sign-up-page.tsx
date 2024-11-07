import { Link, useLocation } from 'react-router-dom'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { buttonVariants } from '@/components/ui/button'
import ROUTER_PATHS from '@/constants/router-paths'
import SignUpForm from '@/forms/sign-up-form'

export default function SignUpPage() {
  const { state } = useLocation()

  return (
    <>
      <SignUpForm />

      <Alert>
        <AlertDescription>
          If you have an account please
          {' '}
          <Link
            to={{ pathname: ROUTER_PATHS.signIn }}
            state={state}
            className={buttonVariants({ variant: 'link', className: 'px-0' })}
          >
            sing-in
          </Link>.
        </AlertDescription>
      </Alert>
    </>
  )
}
