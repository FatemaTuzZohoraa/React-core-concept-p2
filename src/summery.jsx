//1
fetch("url")
.then(res=>res.json)
.then(data=>console.log(data));

//2
const loadData=async()=>{
  const res= await fetch("url");
  const data = res.json();
  return data;
}
//3 
  <Suspense fallback={<Loading />}>
    <SomeComponent />
  </Suspense>


