import asyncIndexDBStore from '@/async-index-db'

interface User {
  id: string
  email: string
  role: string
  password: string
  name?: string
  surname?: string
}

const USERS: Array<User> = []
const DD_NAME = 'auth-example'
const DB_VERSION = 1
const sessionStorePromise = asyncIndexDBStore<IDBValidKey>({
  bdName: DD_NAME,
  storeName: 'session',
  dbVersion: 2,
})
const usersStorePromise = asyncIndexDBStore<Omit<User, 'id'>>({
  bdName: DD_NAME,
  storeName: 'users',
  dbVersion: DB_VERSION,
  storeOptions: {
    keyPath: 'id',
    autoIncrement: true,
  },
})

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
  const newUser = {
    ...variables,
    role: 'user',
  }

  const [usersStore, sessionStore] = await Promise.all([usersStorePromise, sessionStorePromise])
  const id = await usersStore.add(newUser)
  await sessionStore.add(id)

  user = omit({ id: id.toString(), ...newUser }, ['password'])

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
