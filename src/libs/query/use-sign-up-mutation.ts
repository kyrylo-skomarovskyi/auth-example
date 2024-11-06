import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { signUp, type SignUpVariables } from '../../api'
import { createUserKey } from './user-options'
import ROUTER_PATHS from '../../constants/router-paths'

export default function useSignUpMutation() {
  const queryClient = useQueryClient()
  const { state } = useLocation()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async (variables: SignUpVariables) => {
      const response = await signUp(variables)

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
