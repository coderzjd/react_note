import React, { memo, useEffect } from 'react'
import { increAction } from '../store/counter'
import { getDataListAction } from '../store/datalist'
import { useDispatch, useSelector } from 'react-redux'

const Home = memo(() => {
  const counter = useSelector(state => state.counter)
  const dataList = useSelector(state => state.dataList)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getDataListAction())
  }, [dispatch])

  return (
    <>
      <h1>home4中当前计数{counter}</h1>
      <div>{dataList}</div>
      <button onClick={() => dispatch(increAction())}>Home4 + 1</button>
    </>
  )
})

export default Home
