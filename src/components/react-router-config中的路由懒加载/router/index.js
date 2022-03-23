import asyncComponent from '../asyncComponent-zjd'
// import asyncComponent from '../asyncComponent'

// Home组件第一个展示，为了加载速度，不用懒加载
import Home from '../pages/home'
const About = asyncComponent(() => import('../pages/about'))
const AboutMY = asyncComponent(() => import('../pages/about-me'))
const AboutOther = asyncComponent(() => import('../pages/about-other'))

const routes = [
  {
    path: '/',
    component: Home,
    exact: true,
  },
  {
    path: '/about',
    component: About,
    routes: [
      {
        path: '/about',
        component: AboutMY,
        exact: true,
      },
      {
        path: '/about/other',
        component: AboutOther,
      },
    ],
  },
]
export default routes
