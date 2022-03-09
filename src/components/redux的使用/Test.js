import React, { PureComponent, createContext, forwardRef } from 'react'
import { Provider } from 'react-redux'
import store from './store'

import About from './pages/about'
import Home from './pages/home'
import Home2 from './pages/home2'
import Home3 from './pages/home3-react-redux的使用'

export default class Test extends PureComponent {
  render() {
    return (
      <Provider store={store}>
        <Home></Home>
        <hr />
        <Home2></Home2>
        <hr />
        <Home3></Home3>
        <hr />
        <About></About>
      </Provider>
    )
  }
}
