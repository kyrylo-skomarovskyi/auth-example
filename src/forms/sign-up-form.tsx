import { useForm }  from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { DevTool } from '@hookform/devtools'
import { object, string, ref } from 'yup'
import useSignUpMutation from '../libs/query/use-sign-up-mutation'

const FIELDS = {
  email: 'email',
  password: 'password',
  confirmPassword: 'confirmPassword',
  name: 'name',
  surname: 'surname',
} as const

const signUnSchema = object({
  [FIELDS.name]: string()
    .trim()
    .required(),
  [FIELDS.surname]: string()
    .trim()
    .required(),
  [FIELDS.email]: string()
    .email()
    .trim()
    .required(),
  [FIELDS.password]: string()
    .trim()
    .min(4)
    .matches(/^\S+$/, { message: ({ path }) => `${path} cannot contain spaces` })
    .required(),
  [FIELDS.confirmPassword]: string()
    .label('Confirm Password')
    .oneOf(
      [ref(FIELDS.password), ''],
      ({ label }) => `${label} must match ${FIELDS.password}`
    )
    .required(),
})

export default function SignUnForm() {
  const { isPending, mutate } = useSignUpMutation()
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { isValid, isDirty, errors },
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      [FIELDS.name]: '',
      [FIELDS.surname]: '',
      [FIELDS.email]: '',
      [FIELDS.password]: '',
      [FIELDS.confirmPassword]: '',
    },
    resolver: yupResolver(signUnSchema),
  })
  const onSubmit = handleSubmit((fields) => {
    mutate({
      name: fields[FIELDS.name],
      surname: fields[FIELDS.surname],
      email: fields[FIELDS.email],
      password: fields[FIELDS.password],
    }, {
      onError(error) {
        setError(FIELDS.email, { type: 'custom', message: error.message })
        console.log(error)
      }
    })
  })

  return (
    <div>
      <h3>Sign-Up</h3>

      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor={FIELDS.name}>Name:</label>

          <input id={FIELDS.name} {...register(FIELDS.name)} />

          <p>{errors.name?.message ?? ' '}</p>
        </div>

        <div>
          <label htmlFor={FIELDS.surname}>Surname:</label>

          <input id={FIELDS.surname} {...register(FIELDS.surname)} />

          <p>{errors.surname?.message ?? ' '}</p>
        </div>

        <div>
          <label htmlFor={FIELDS.email}>Email:</label>

          <input id={FIELDS.email} {...register(FIELDS.email)} />

          <p>{errors.email?.message ?? ' '}</p>
        </div>

        <div>
          <label htmlFor={FIELDS.password}>Password:</label>

          <input id={FIELDS.password} {...register(FIELDS.password)} type="password" />

          <p>{errors.password?.message ?? ' '}</p>
        </div>

        <div>
          <label htmlFor={FIELDS.confirmPassword}>Confirm password:</label>

          <input id={FIELDS.confirmPassword} {...register(FIELDS.confirmPassword)} type="password" />

          <p>{errors.confirmPassword?.message ?? ' '}</p>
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

      <DevTool control={control} />
    </div>
  )
}
