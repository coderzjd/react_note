import React, { PureComponent, createContext, forwardRef } from 'react'
import CssTransition from './transitions/cssTransition'
import SwitchTransition from './transitions/switchTransition'
export default class Test extends PureComponent {
  render() {
    return (
      <>
        <CssTransition></CssTransition>
        <hr />
        <SwitchTransition></SwitchTransition>
      </>
    )
  }
}
