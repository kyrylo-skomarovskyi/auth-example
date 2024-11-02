interface User {
  email: string
  role: string
  name?: string
  surname?: string
}

let user: User | null = null

function delay(timeout: number) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, timeout)
  })
}

export async function signIn(email: string, password: string) {
  await delay(2 * 1_000 * Math.random())
  console.log({ email, password })

  user = {
    name: 'John',
    surname: 'Doe',
    email,
    role: 'user',
  }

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
