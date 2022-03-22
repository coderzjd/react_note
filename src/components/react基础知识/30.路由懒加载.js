import React, { Component } from 'react'

export default function asyncComponent(importComponent, delay = 0) {
  class AsyncComponent extends Component {
    constructor(props) {
      super(props)

      this.state = {
        component: null,
      }
    }

    async UNSAFE_componentWillMount() {
      // 利用webpack的分包机制实现
      const { default: component } = await importComponent()
      setTimeout(() => {
        this.setState({
          component
        })
      }, delay)
    }

    render() {
      const C = this.state.component

      return C
        ? <C {...this.props} />
        : <div style={{ width: '100%', paddingTop: '20px', textAlign: 'center' }}></div>
    }
  }

  return AsyncComponent
}
