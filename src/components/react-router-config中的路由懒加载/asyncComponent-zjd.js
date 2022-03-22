import React, { useState, useEffect } from 'react'

export default function asyncComponent(importComponent) {
  const AsyncComponent = props => {
    const [Cpn, setCpn] = useState(null)
    useEffect(async () => {
      const { default: component } = await importComponent()
      console.log(component, 'config传参来的1112223333')
      setCpn(component)
    })
    console.log(Cpn, 'config传参来的111222')
    return Cpn ? <Cpn {...props} /> : 'zjd'
  }

  return AsyncComponent
}
