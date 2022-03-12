import About from '../pages/about'
import AboutMY from '../pages/about-me'
import AboutOther from '../pages/about-other'
import Home from '../pages/home'
import NotFind from '../pages/notFind'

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
  {
    component: NotFind,
  },
]
export default routes
