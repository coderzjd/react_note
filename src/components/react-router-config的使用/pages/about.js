import React, { PureComponent, Component } from 'react'
import { renderRoutes } from 'react-router-config'
import { NavLink, Route, Switch } from 'react-router-dom'
import AboutMY from './about-me'
import AboutOther from './about-other'

export default class About extends PureComponent {
  componentDidMount() {
    // 此属性是由react-router-config传参来的
    console.log(this.props.route.routes)
  }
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

          {/* <Switch>
            <Route path='/about/' exact component={AboutMY} />
            <Route path='/about/other' exact component={AboutOther} />
          </Switch> */}
          {renderRoutes(this.props.route.routes)}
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
