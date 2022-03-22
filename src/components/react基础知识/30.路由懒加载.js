import  React, { Component, Suspense } from "react"


const Test1 = React.lazy(()=>import("./Test1"))
const Test2 = React.lazy(()=>import("./Test1"))

function MyComponent(){
  return(
    <div>
      <Suspense fallback={<div>loading...</div>}> 
        <section>   // suspense可以包含多个需要懒加载的文件
            <Test1/> 
            <Test2/>
        </section>
      </Suspense>
    </div>
  )
} 