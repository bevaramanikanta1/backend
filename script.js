fetch("http://http://localhost:3000/product")
.then((res)=>res.json())
.then((res=>(document.body.innerHtml=res)))