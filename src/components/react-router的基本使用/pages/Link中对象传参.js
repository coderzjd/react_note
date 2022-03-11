import React, { PureComponent } from 'react'

export default class ObjTransmitParams extends PureComponent {
  componentDidMount() {
    console.log(this.props.location)
  }
  render() {
    return <div>ObjTransmitParams</div>
  }
}
