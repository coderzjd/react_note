import React, { PureComponent, Component } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Switch, NavLink, withRouter } from 'react-router-dom'
import About from './pages/about'
import Home from './pages/home'
import Profile from './pages/profile'
import NotFind from './pages/notFind'
import ID from './pages/动态路由传参'
import Product from './pages/路由传参query'
import ObjTransmitParams from './pages/Link中对象传参'
import './index.css'

class Test extends PureComponent {
  render() {
    return (
      <>
        <div>Test</div>
        {/* <Link to='/'>首页</Link>
          <Link to='/about'>关于</Link>
          <Link to='/profile'>我的</Link>
          <Link to='/user'>用户</Link>
          <Link to='/login'>登陆</Link> */}

        <NavLink exact to='/' activeClassName='link-active'>
          首页
        </NavLink>
        <NavLink exact to='/about'>
          关于
        </NavLink>
        <NavLink to='/profile'>我的</NavLink>
        <NavLink to='/about/other'>其他</NavLink>
        {/* 动态路由参数传递 */}
        <NavLink to='/user/666/777'>用户</NavLink>
        <NavLink to='/product?name=张久冬&age=18'>产品</NavLink>
        <NavLink
          to={{
            pathname: '/obj',
            search: 'name=zjd&age=90',
            state: { name: '张久冬', age: 18 },
          }}
        >
          Link中对象传参
        </NavLink>
        <button onClick={() => this.JoinClick()}>点击加入我们（外面）</button>

        <Switch>
          <Route path='/' exact component={Home} />
          <Route path='/about' component={About} />
          <Route path='/profile' component={Profile} />
          {/* 动态路由参数传递 */}
          <Route path='/user/:id/:name' component={ID} />
          <Route path='/product' component={Product} />
          <Route path='/obj' component={ObjTransmitParams} />
          <Route component={NotFind} />
        </Switch>
      </>
    )
  }
  JoinClick() {
    console.log(this.props)
    this.props.history.push('/about/join')
    // window.history.pushState('', '', '/about/join')
  }
}
export default withRouter(Test)
