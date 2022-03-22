import React, { Component } from 'react'

export default function asyncComponent(importComponent, delay = 0) {
  class AsyncComponent extends Component {
    constructor(props) {
      super(props)

      this.state = {
        component: null,
      }
    }

    async componentDidMount() {
      // 利用了webpack中的分包原理
      const { default: component } = await importComponent()
      console.log(component, 'config传参来的1112223333')
      this.setState({
        component,
      })
    }

    render() {
      const C = this.state.component
      console.log(C, 'config传参来的111222')
      return C ? <C {...this.props} /> : <div style={{ width: '100%', paddingTop: '20px', textAlign: 'center' }}></div>
    }
  }

  return AsyncComponent
}
