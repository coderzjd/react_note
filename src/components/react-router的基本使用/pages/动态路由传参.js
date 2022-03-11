import React, { PureComponent } from 'react'

export default class ID extends PureComponent {
  componentDidMount() {
    console.log(this.props)
    /* 动态路由参数传递 */
    console.log(this.props.match.params)
  }
  render() {
    return <div>ID</div>
  }
}
