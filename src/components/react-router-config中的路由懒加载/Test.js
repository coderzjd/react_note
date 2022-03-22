import React, { PureComponent, Component, Fragment } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Switch, NavLink, withRouter } from 'react-router-dom'
import { renderRoutes } from 'react-router-config'
import routes from './router'
import './index.css'

class Test extends PureComponent {
  render() {
    return (
      <>
        <div>路由懒加载</div>
        <NavLink exact to='/' activeClassName='link-active'>
          首页
        </NavLink>
        <NavLink to='/about'>关于</NavLink>
        <NavLink to='/profile'>我的</NavLink>
        {renderRoutes(routes)}
      </>
    )
  }
}
export default Test
