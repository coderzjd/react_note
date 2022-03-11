import React, { PureComponent, Component } from 'react'
import { NavLink, Route, Switch } from 'react-router-dom'
import AboutMY from './about-me'
import AboutOther from './about-other'
import AboutJoin from './about-join'

export default class About extends PureComponent {
  render() {
    return (
      <>
        <div>
          <NavLink exact to='/about/'>
            我的my
          </NavLink>
          <NavLink exact to='/about/other'>
            其他
          </NavLink>
          <button onClick={() => this.AboutJoinClick()}>点击加入我们（里面）</button>

          <Switch>
            <Route path='/about/' exact component={AboutMY} />
            <Route path='/about/other' exact component={AboutOther} />
            <Route path='/about/join' exact component={AboutJoin} />
          </Switch>
        </div>
      </>
    )
  }
  AboutJoinClick() {
    //   通过路由渲染的组件，会在props中增加属性
    console.log(this.props)
    this.props.history.push('/about/join')
  }
}
