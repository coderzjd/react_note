import React, { PureComponent, createContext, forwardRef } from 'react'
import About from './pages/about'
import Home from './pages/home'
export default class Test extends PureComponent {
  render() {
    return (
      <>
        <Home></Home>
        <hr />
        <About></About>
      </>
    )
  }
}
