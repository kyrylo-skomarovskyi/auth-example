import { Link, useLocation } from 'react-router-dom'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { buttonVariants } from '@/components/ui/button'
import ROUTER_PATHS from '@/constants/router-paths'
import SignInForm from '@/forms/sign-in-form'

export default function SignInPage() {
  const { state } = useLocation()

  return (
    <>
      <SignInForm />

      <Alert>
        <AlertDescription>
          If you don't have a profile, please
          {' '}
          <Link
            to={{ pathname: ROUTER_PATHS.signUp }}
            state={state}
            className={buttonVariants({ variant: 'link', className: 'px-0' })}
          >
            sing-up
          </Link>.
        </AlertDescription>
      </Alert>
    </>
  )
}
