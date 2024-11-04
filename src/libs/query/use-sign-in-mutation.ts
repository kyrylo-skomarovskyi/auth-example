import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { signIn } from '../../api'
import ROUTER_PATHS from '../../constants/router-paths'
import { createUserKey } from './user-options'

interface LoginVariables {
  username: string
  password: string
}

export default function useSignInMutation() {
  const queryClient = useQueryClient()
  const { state } = useLocation()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async (variables: LoginVariables) => {
      const response = await signIn(variables.username, variables.password)

      return response
    },
    onSuccess: (data) => {
      const authKey = createUserKey()
      const redirectPath = state?.from ?? ROUTER_PATHS.root
      queryClient.setQueryData(authKey, data)
      // void queryClient.invalidateQueries({ queryKey: authKey })
      queryClient.invalidateQueries({ queryKey: authKey }).catch(console.error)
      navigate(redirectPath)
    }
  })
}
