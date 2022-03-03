import React, { Component, PureComponent } from 'react'
export class Test extends Component {
  constructor(props) {
    super(props)
    this.state = {
      name: 'zjd',
      message: 'hellow',
      title: {
        job: 'coder',
      },
    }
  }
  changeName() {
    this.setState({
      name: 'qq',
    })
  }
  changeMessage() {
    this.setState({
      message: '你好',
    })
  }
  changeTitle() {
    this.state.title.job = 'bob'
    this.setState({})
  }
  render() {
    console.log('Test 的render函数被调用')
    return (
      <>
        <div>{this.state.name}</div>
        <div>{this.state.title.job}</div>
        <button onClick={() => this.changeName()}>改变名字</button>
        <button onClick={() => this.changeMessage()}>改变消息</button>
        <button onClick={() => this.changeTitle()}>改变title</button>
        <hr />
        <SonSon message={this.state.message} title={this.state.title}></SonSon>
      </>
    )
  }
}

// PureComponent
// 自动实现了shouldComponentUpdate进行校验
// 浅层比较props和state
class SonSon extends PureComponent {
  render() {
    console.log('SonSon 的render函数被调用')
    return (
      <>
        <span>{this.props.message}</span>
        <div>{this.props.title.job}</div>
        <div>SonSon</div>
      </>
    )
  }
}
