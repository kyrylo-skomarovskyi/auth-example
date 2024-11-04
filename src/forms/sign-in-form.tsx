import { useForm }  from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { DevTool } from '@hookform/devtools'
import { object, string } from 'yup'
import useSignInMutation from '../libs/query/use-sign-in-mutation'

const FIELDS = {
  username: 'username',
  password: 'password',
} as const

const loginSchema = object({
  [FIELDS.username]: string()
    .trim()
    .required(),
  [FIELDS.password]: string()
    .trim()
    .min(4)
    .matches(/^\S+$/, { message: ({ path }) => `${path} cannot contain spaces` })
    .required(),
})

export default function SignInForm() {
  const { isPending, mutate } = useSignInMutation()
  const {
    control,
    register,
    handleSubmit,
    formState: { isValid, isDirty, errors },
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      [FIELDS.username]: '',
      [FIELDS.password]: '',
    },
    resolver: yupResolver(loginSchema),
  })
  const onSubmit = handleSubmit(fields => {
    mutate({
      username: fields[FIELDS.username],
      password: fields[FIELDS.password]
    })
  })

  return (
    <div>
      <h3>Sign-in</h3>

      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor={FIELDS.username}>Username:</label>

          <input id={FIELDS.username} {...register(FIELDS.username)} />

          <p>{errors.username?.message ?? ' '}</p>
        </div>

        <div>
          <label htmlFor={FIELDS.password}>Password:</label>

          <input id={FIELDS.password} {...register(FIELDS.password)} type="password"/>

          <p>{errors.password?.message ?? ' '}</p>
        </div>

        <div>
          <button
            type="submit"
            disabled={isPending || !isValid || !isDirty}
          >
            Sign in
          </button>
        </div>
      </form>

      <DevTool control={control}/>
    </div>
  )
}
