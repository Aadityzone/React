import { useState } from "react"


function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
     <div className="w-full h-screen duration-200"
     style={{backgroundColor : color}}>
      <div className="fixed flex flex-wrap justify-center         bottom-12 inset-x-0 px-2">
         <div className="flex flex-wrap justify-center bg-white
           px-2 py-3 rounded-3xl gap-3 shadow-lg">
            <button
            onClick={()=>setColor("red")}
            className="outline-none px-4 rounded-full py-1"
            style={{backgroundColor: "red"}}
            >red</button>
            <button
            onClick={()=>setColor("blue")}
            className="outline-none px-4 rounded-full py-1"
            style={{backgroundColor: "blue"}}
            >blue</button>
            <button
            onClick={()=>setColor("green")}
            className="outline-none px-4 rounded-full py-1"
            style={{backgroundColor: "green"}}
            >green</button>
            <button
            onClick={()=>setColor("black")}
            className="outline-none px-4 rounded-full py-1"
            style={{backgroundColor: "black"}}
            >black</button>
            <button
            onClick={()=>setColor("pink")}
            className="outline-none px-4 rounded-full py-1"
            style={{backgroundColor: "pink"}}
            >pink</button>
            
            
         </div>
       </div>
     </div>
     
    </>
  )
}

export default App
