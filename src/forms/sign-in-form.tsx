import { useForm }  from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { DevTool } from '@hookform/devtools'
import { object, string } from 'yup'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import PasswordField from '@/components/ui/password-field'
import TextField from '@/components/ui/text-field'
import useSignInMutation from '@/libs/query/use-sign-in-mutation'

const FIELDS = {
  email: 'email',
  password: 'password',
} as const

const signInSchema = object({
  [FIELDS.email]: string()
    .email()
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
    formState: { isValid, errors },
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      [FIELDS.email]: '',
      [FIELDS.password]: '',
    },
    resolver: yupResolver(signInSchema),
  })
  const onSubmit = handleSubmit(fields => {
    mutate({
      email: fields[FIELDS.email],
      password: fields[FIELDS.password]
    })
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign-in</CardTitle>
      </CardHeader>

      <form onSubmit={onSubmit}>
        <CardContent className="space-y-3">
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
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            disabled={isPending || !isValid}
          >
            Sign-in
          </Button>
        </CardFooter>
      </form>

      <DevTool control={control} />
    </Card>
  )
}
