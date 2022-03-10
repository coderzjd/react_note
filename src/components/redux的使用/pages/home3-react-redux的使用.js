import React, { PureComponent } from 'react'
import { increAction } from '../store/actionCreators'
// import { connect, connectMX, connectMY } from '../utils'
import { connect } from 'react-redux'
function Home(props) {
  return (
    <>
      <h1>home3中当前计数{props.counter}</h1>
      <button onClick={() => props.incrementClick()}>Home3 + 1</button>
      {props.dataList.map(item => {
        return <div key={item}>{item}</div>
      })}
    </>
  )
}
const mapStateToProps = state => ({ counter: state.counter, dataList: state.dataList })
const mapDispachToprops = dispatch => {
  return {
    incrementClick: function () {
      dispatch(increAction())
    },
  }
}
export default connect(mapStateToProps, mapDispachToprops)(Home)
