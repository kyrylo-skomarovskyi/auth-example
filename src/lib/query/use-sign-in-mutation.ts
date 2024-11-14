import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { signIn, type SignInVariables } from '../../api.ts'
import ROUTER_PATHS from '../../constants/router-paths.ts'
import { createUserKey } from './user-options.ts'

export default function useSignInMutation() {
  const queryClient = useQueryClient()
  const { state } = useLocation()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async (variables: SignInVariables) => {
      const response = await signIn(variables)

      return response
    },
    onSuccess: (data) => {
      const authKey = createUserKey()
      const redirectPath = state?.from ?? ROUTER_PATHS.root
      queryClient.setQueryData(authKey, data)
      queryClient.invalidateQueries({ queryKey: authKey }).catch(console.error)
      navigate(redirectPath)
    }
  })
}
