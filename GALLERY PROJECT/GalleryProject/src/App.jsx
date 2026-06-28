import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [UserData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const responce = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=21`
    );

    setUserData(responce.data);
  };

  useEffect(function(){
    getData()
  },[index])

  let printuserdata = <h3 className='text-xs absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2 font-semibold text-gray-300'>Loading...</h3>;

  if (UserData.length > 0) {
    printuserdata = UserData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url}>
            <div className="h-40 w-44 bg-white rounded-xl ">
              <img
                className="h-full w-full overflow-hidden object-cover rounded-xl"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h2 className="font-bold text-lg">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="bg-black overflow-auto p-4 h-screen text-white">
      
       <div className='flex flex-wrap gap-4 py-2 px-15'>
        {printuserdata}
      </div>

      <div className='flex justify-center gap-6 py-15 items-center'>
        <button style={{opacity : index == 1 ? 0.5 : 1}} className='bg-amber-300 text-black rounded px-4 py-2 text-sm cursor-pointer active:scale-95 font-semibold' onClick={()=>{
          if(index>1){
            setIndex(index - 1)
            setUserData([])
          }
          
        }}>Prev</button>
        <h1 className='text-xl'>Page {index}</h1>
        <button className='bg-amber-300 text-black rounded px-4 py-2 text-sm cursor-pointer active:scale-95 font-semibold' onClick={()=>{
          setUserData([])
          setIndex(index + 1)
          
        }}>Next</button>
      </div>
    </div>
  );
};

export default App;
