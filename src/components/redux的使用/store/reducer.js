import { INCREMENT } from './constants'
const defaultState = {
  counter: 0,
}
export default function (state = defaultState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, counter: state.counter + 1 }
      break
    default:
      return state
  }
}
