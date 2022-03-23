import { lazy as asyncComponent, Suspense } from 'react'

// Home组件第一个展示，为了加载速度，不用懒加载
import Home from '../pages/home'
const About = asyncComponent(() => import('../pages/about'))
const AboutMY = asyncComponent(() => import('../pages/about-me'))
const AboutOther = asyncComponent(() => import('../pages/about-other'))

const SuspenseComponent = Component => props => {
  return (
    <Suspense fallback={null}>
      <Component {...props}></Component>
    </Suspense>
  )
}

const routes = [
  {
    path: '/',
    component: Home,
    exact: true,
  },
  {
    path: '/about',
    component: SuspenseComponent(About),
    routes: [
      {
        path: '/about',
        component: SuspenseComponent(AboutMY),
        exact: true,
      },
      {
        path: '/about/other',
        component: SuspenseComponent(AboutOther),
      },
    ],
  },
]
export default routes
