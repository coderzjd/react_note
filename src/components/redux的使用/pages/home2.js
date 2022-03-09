import React, { PureComponent } from 'react'
import { increAction } from '../store/actionCreators'
import store from '../store'
import { connect, connectMX, connectMY } from '../utils'
function Home(props) {
  return (
    <>
      <h1>home2中当前计数{props.counter}</h1>
      <button onClick={() => props.incrementClick()}>Home2 + 1</button>
    </>
  )
}
const mapStateToProps = state => ({ counter: state.counter })
const mapDispachToprops = dispatch => {
  return {
    incrementClick: function () {
      dispatch(increAction())
    },
  }
}
// export default connect(mapStateToProps, mapDispachToprops)(Home)
// export default connectMX(mapStateToProps, mapDispachToprops)(Home)
export default connectMY(store)(mapStateToProps, mapDispachToprops)(Home)
