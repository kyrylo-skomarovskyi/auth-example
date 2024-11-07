import { useForm }  from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { DevTool } from '@hookform/devtools'
import { object, string, ref } from 'yup'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import PasswordField from '@/components/ui/password-field'
import TextField from '@/components/ui/text-field'
import useSignUpMutation from '@/libs/query/use-sign-up-mutation'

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
    formState: { isValid, errors },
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
    <Card>
      <CardHeader>
        <CardTitle>Sign-up</CardTitle>
      </CardHeader>

      <form onSubmit={onSubmit}>
        <CardContent className="space-y-3">
          <TextField
            {...register(FIELDS.name)}
            label="Name"
            type="text"
            error={errors.name?.message}
          />

          <TextField
            {...register(FIELDS.surname)}
            label="Surname"
            type="text"
            error={errors.surname?.message}
          />

          <TextField
            {...register(FIELDS.email)}
            label="Email"
            type="email"
            error={errors.email?.message}
          />

          <PasswordField
            {...register(FIELDS.password)}
            label="Password"
            error={errors.password?.message}
          />

          <PasswordField
            {...register(FIELDS.confirmPassword)}
            label="Confirm password"
            error={errors.confirmPassword?.message}
          />
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            disabled={isPending || !isValid}
          >
            Sign-up
          </Button>
        </CardFooter>
      </form>

      <DevTool control={control}/>
    </Card>
  )
}
