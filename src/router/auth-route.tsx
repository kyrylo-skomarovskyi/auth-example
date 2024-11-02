import { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { USER_OPTIONS } from '../libs/query/user-options'
import ROUTER_PATHS from '../constants/router-paths'

export default function AuthRoute({ children }: PropsWithChildren) {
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

  if (user) {
    return (
      <div>
        <h3>Info</h3>
        <p>
          You already signed
          {' '}
          <Link to={{ pathname: ROUTER_PATHS.root }} replace>app</Link>
        </p>
      </div>
    )
  }

  return children
}
