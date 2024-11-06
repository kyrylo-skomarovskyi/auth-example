interface User {
  id: string
  email: string
  role: string
  password: string
  name?: string
  surname?: string
}

const USERS: Array<User> = []

let user: Omit<User, 'password'> | null = null

function delay(timeout: number) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, timeout)
  })
}

function omit<T, K extends keyof T>(object: T, keys: Array<K>): Omit<T, K> {
  const result = { ...object }

  keys.forEach((key) => {
    delete result[key]
  })

  return result
}

export type SignUpVariables = Omit<Required<User>, 'id' | 'role'>

export async function signUp(variables: SignUpVariables) {
  await delay(2 * 1_000 * Math.random())

  const exist = USERS.some(({ email }) => email === variables.email)

  if (exist) {
    throw new Error('A user with this email already exists.')
  }

  const id = USERS.length + 1
  const newUser = {
    ...variables,
    id: id.toString(),
    role: 'user',
  }

  USERS.push(newUser)

  user = omit(newUser, ['password'])

  return user
}

export type SignInVariables = Pick<Required<User>, 'email' | 'password'>
export async function signIn(variables: SignInVariables) {
  await delay(2 * 1_000 * Math.random())
  const result = USERS.find(({ email, password }) =>
    email === variables.email && password === variables.password
  )

  if (!result) {
    return null
  }

  user = omit(result, ['password'])

  return user
}

export async function getUser() {
  await delay(2 * 1_000 * Math.random())

  return user
}

export async function signOut() {
  await delay(2 * 1_000 * Math.random())

  user = null

  return user
}
