import React, { Component } from 'react'

// 1.创建context对象,
const UserContext = React.createContext({
  name: 'coderzjd',
})

export class Test extends Component {
  render() {
    return (
      <>
        <div>父组件</div>
        <hr />
        <UserContext.Provider value={{ name: 'coder' }}>
          <TestSon></TestSon>
        </UserContext.Provider>
        <hr />
        <TestSon></TestSon>
      </>
    )
  }
}
export class TestSon extends Component {
  render() {
    return (
      <>
        <div>子组件1</div>
        <TestSon2></TestSon2>
      </>
    )
  }
}

function TestSon2(props) {
  return (
    <UserContext.Consumer>
      {value => {
        return (
          <>
            <div>子组件2</div>
            {value.name}
          </>
        )
      }}
    </UserContext.Consumer>
  )
}
