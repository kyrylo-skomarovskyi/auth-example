import { PropsWithChildren } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import ROUTER_PATHS from '@/constants/router-paths'
import { USER_OPTIONS } from '@/lib/query/user-options'

export default function ProtectedRoute({ children }: PropsWithChildren) {
  const { isLoading, error, data: user } = useQuery(USER_OPTIONS)
  const location = useLocation()

  if (isLoading) {
    return <div className="w-fit px-2 mx-auto">loading...</div>
  }

  if (error) {
    return (
      <div className="w-fit px-2 mx-auto">
        <h3>Error</h3>
        <p>{error.message}</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="w-fit px-2 mx-auto">
        <h3>Info</h3>

        <p>
          No Data
          {' '}
          <Button asChild>
            <Link
              to={{ pathname: ROUTER_PATHS.signIn }}
              state={{ from: location }}
            >
              Sign-in
            </Link>
          </Button>
        </p>
      </div>
    )
  }

  return children
}
