import React, { PureComponent, createContext, forwardRef } from 'react'
import { Provider } from 'react-redux'
import store from './store'

import About from './pages/about'
import Home4 from './pages/home4-redux-在fuc组件的使用'

export default class Test extends PureComponent {
  render() {
    return (
      <Provider store={store}>
        <Home4></Home4>
        <hr />
        <About></About>
      </Provider>
    )
  }
}
