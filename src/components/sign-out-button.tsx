import { ComponentProps } from 'react'
import useSignOutMutation from '../libs/query/use-sign-out-mutation'

type SignOutButtonProps = Omit<ComponentProps<'button'>, 'type' | 'onClick'>

export default function SignOutButton({ disabled, ...props }: SignOutButtonProps) {
  const { isPending, mutate } = useSignOutMutation()
  const signOut = () => {
    mutate()
  }

  return <button
    {...props}
    type="button"
    onClick={signOut}
    disabled={isPending || disabled}
  />
}
