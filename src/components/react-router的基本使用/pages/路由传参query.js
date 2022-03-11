import React, { PureComponent } from 'react'

export default class Product extends PureComponent {
  componentDidMount() {
    console.log(this.props)
  }
  render() {
    return <div>Product</div>
  }
}
