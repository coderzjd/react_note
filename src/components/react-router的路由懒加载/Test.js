import React, { PureComponent, Component } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Switch, NavLink, withRouter } from 'react-router-dom'
import asyncComponent from './asyncComponent'
import './index.css'
const About  = asyncComponent(()=>import('./pages/about'))
const Home  = asyncComponent(()=>import('./pages/home'))
const Profile  = asyncComponent(()=>import('./pages/profile'))

class Test extends PureComponent {
  render() {
    return (
      <>
        <div>Test</div>
        <NavLink exact to='/' activeClassName='link-active'>
          首页
        </NavLink>
        <NavLink exact to='/about'>
          关于
        </NavLink>
        <NavLink to='/profile'>我的</NavLink>
        <Switch>
          <Route path='/' exact component={Home} />
          <Route path='/about' component={About} />
          <Route path='/profile' component={Profile} />
        </Switch>
      </>
    )
  }
}
export default withRouter(Test)
