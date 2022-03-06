import React, { PureComponent, createContext, forwardRef } from 'react'
import { Button, DatePicker } from 'antd'
export default class Test extends PureComponent {
  render() {
    return (
      <>
        <div>Test</div>
        <Button type='primary'>Primary Button</Button>
        <DatePicker></DatePicker>
      </>
    )
  }
}
