
// function must return single element
// <> </> : fragment can be used to group multiple elements
function Hello() {
  return (
    <>
      <h1>Book Name</h1>
      <h2>Book Price</h2>
      <h3>Book Author</h3>      
    </>
  )
}


export default function App(){
  return (
  <>
    <h1>hello react</h1>
    <Hello/>
  </>
  )
}