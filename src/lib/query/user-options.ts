import { queryOptions } from '@tanstack/react-query'
import { getUser } from '../../api.ts'

export function createUserKey() {
  return ['/user'] as const
}

export const USER_OPTIONS = queryOptions({
  queryKey: createUserKey(),
  queryFn: async () => {
    const response = await getUser()

    return response
  },
  staleTime: Infinity, // if user never changes
})
