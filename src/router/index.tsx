import { lazy, Suspense } from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import ROUTER_PATHS from '@/constants/router-paths'
import AuthRoute from './auth-route'
import ProtectedRoute from './protected-route'

const SignInPage = lazy(() => import('./sign-in-page'))
const SignUnPage = lazy(() => import('./sign-up-page'))
const MainPage = lazy(() => import('./main-page'))

const router = createBrowserRouter([
  {
    path: ROUTER_PATHS.root,
    element: (
      <ProtectedRoute>
        <Suspense fallback={<p>common app fallback</p>}>
          <Outlet />
        </Suspense>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<p>main page fallback</p>}>
            <MainPage />
          </Suspense>
        ),
      }
    ],
  },
  {
    path: ROUTER_PATHS.auth,
    element: (
      <div className="mx-auto px-4 pt-4 max-w-md md:px-10 md:pt-10 space-y-4">
        <AuthRoute>
          <Suspense fallback={<p>common auth fallback</p>}>
            <Outlet />
          </Suspense>
        </AuthRoute>
      </div>
    ),
    children: [
      {
        path: ROUTER_PATHS.signIn,
        element: (
          <Suspense fallback={<p>sign-in fallback</p>}>
            <SignInPage />
          </Suspense>
        ),
      },
      {
        path: ROUTER_PATHS.signUp,
        element: (
          <Suspense fallback={<p>sign-up fallback</p>}>
            <SignUnPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <div>Not Found</div>
  }
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
