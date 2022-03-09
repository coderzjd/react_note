// 1.标签模板字符串
const age = 'zjd'
const height = 170
function foo(...params) {
  console.log(params)
}
foo`my age is ${age} height is ${height}`

const aaa = { name: 'zjd', age: 18 }
console.log({ ...aaa, age: 20 })

