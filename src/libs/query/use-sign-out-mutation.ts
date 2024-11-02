import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { createUserKey } from './user-options'
import { signOut } from '../../api'
import ROUTER_PATHS from '../../constants/router-paths'

export default function useSignOutMutation() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: signOut,
    onSuccess(data) {
      const userKey = createUserKey()

      queryClient.setQueryData(userKey, data)
      queryClient.resetQueries({ queryKey: userKey })
        .then(() => queryClient.resetQueries())
        .then(() => {
          queryClient.removeQueries({ type: 'inactive' })
          navigate(ROUTER_PATHS.signIn, { replace: true })
        })
        .catch(console.error)
    }
  })
}
