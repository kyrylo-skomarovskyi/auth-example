import { useQuery } from '@tanstack/react-query'
import { Link, useLocation } from 'react-router-dom'
import SignOutButton from '../components/sign-out-button'
import ROUTER_PATHS from '../constants/router-paths.ts';
import { USER_OPTIONS } from '../libs/query/user-options'

export default function MainPage() {
  const location = useLocation()
  const { isLoading, error, data: user } = useQuery(USER_OPTIONS)

  if (isLoading) {
    return <div>loading...</div>
  }

  if (error) {
    return (
      <div>
        <h3>Error</h3>
        <p>{error.message}</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div>
        <h3>Info</h3>
        <p>
          No Data
          {' '}
          <Link to={{ pathname: ROUTER_PATHS.signIn }} state={{ from: location }}>
            Sign-in
          </Link>
        </p>
      </div>
    )
  }

  return (
    <div>
      <pre>
        <code>{JSON.stringify(user, null, 2)}</code>
      </pre>

      <div>
        <SignOutButton>Sign out</SignOutButton>
      </div>
    </div>
  )
}
