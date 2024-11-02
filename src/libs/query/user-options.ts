import { queryOptions } from '@tanstack/react-query'
import { getUser } from '../../api'

export function createUserKey() {
  return ['/user'] as const
}

export const USER_OPTIONS = queryOptions({
  queryKey: createUserKey(),
  queryFn: async (...args) => {
    console.log('User query', args)
    const response = await getUser()

    return response
  },
  staleTime: Infinity, // if user never changes
})
