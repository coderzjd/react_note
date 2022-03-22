import React, { PureComponent, Component } from 'react'
import { NavLink, Route, Switch } from 'react-router-dom'
import AboutMY from './about-me'
import AboutOther from './about-other'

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

          <Switch>
            <Route path='/about/' exact component={AboutMY} />
            <Route path='/about/other' exact component={AboutOther} />
          </Switch>
        </div>
      </>
    )
  }
}
