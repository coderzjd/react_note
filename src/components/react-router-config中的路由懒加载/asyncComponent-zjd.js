import React, { useState, useEffect, useLayoutEffect } from 'react'

export default function asyncComponent(importComponent) {
  const AsyncComponent = props => {
    const [Cpn, setCpn] = useState(null)
    useEffect(async () => {
      importComponent().then((res) => {
        setCpn(res.default)
      })
    }, [])
    return Cpn ? <Cpn {...props} /> : 'zjd'
  }

  return AsyncComponent
}
