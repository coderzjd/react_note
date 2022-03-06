import React, { PureComponent, createContext, forwardRef } from 'react'
import Style from './TestStyle.module.css'

export default class Test extends PureComponent {
  render() {
    return (
      <>
        <div className={Style.title}>Test</div>
      </>
    )
  }
}
