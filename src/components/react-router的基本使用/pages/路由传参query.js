import React, { PureComponent } from 'react'
import { Switch, Route } from 'react-router-dom'
import AboutOther from './about-other'

export default class Product extends PureComponent {
  componentDidMount() {
    console.log(this.props)
  }
  render() {
    return (
      <>
        <div>Product</div>
        <Switch>
          <Route path='/about/other' exact component={AboutOther} />
        </Switch>
      </>
    )
  }
}
