import React, { PureComponent, Component, Fragment } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Switch, NavLink, withRouter } from 'react-router-dom'
import About from './pages/about'
import Home from './pages/home'
import NotFind from './pages/notFind'
import { renderRoutes } from 'react-router-config'
import routes from './router'
import './index.css'

class Test extends PureComponent {
  render() {
    return (
      <>
        <div>Test</div>
        <NavLink exact to='/' activeClassName='link-active'>
          首页
        </NavLink>
        <NavLink to='/about'>关于</NavLink>
        <NavLink to='/profile'>我的</NavLink>
        {/* <Switch>
          <Route path='/' exact component={Home} />
          <Route path='/about' component={About} />
          <Route component={NotFind} />
        </Switch> */}
        {renderRoutes(routes)}
      </>
    )
  }
}
export default Test
