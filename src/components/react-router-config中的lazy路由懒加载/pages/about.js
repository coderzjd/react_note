import React, { PureComponent, Component } from 'react'
import { renderRoutes } from 'react-router-config'
import { NavLink, Route, Switch } from 'react-router-dom'
export default function About(props) {
  return (
    <>
      <div>
        <NavLink exact to='/about/'>
          我的my
        </NavLink>
        <NavLink exact to='/about/other'>
          其他
        </NavLink>
        {renderRoutes(props.route.routes)}
      </div>
    </>
  )
}
