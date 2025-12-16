export default function Product (){
  
  const phones = [
    { id: 1, name: 'Iphone X', price: 300, qty: 5 },
    { id: 2, name: 'Iphone 10', price: 400, qty: 6 },
    { id: 3, name: 'Iphone 12', price: 500, qty: 7 },
    { id: 4, name: 'Google Pixel 6', price: 600, qty: 5 },
    { id: 5, name: 'OnePlus 9 Pro', price: 650, qty: 10 },
    { id: 6, name: 'Xiaomi Mi 11', price: 450, qty: 15 },
    { id: 7, name: 'Nokia 9 PureView', price: 400, qty: 8 },
  ];
return(
    <>
   <div className="min-h-screen bg-white p-10 font-sans">
      
    
      <div className="max-w-6xl mx-auto">

       
        <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
          <h1 className="text-4xl font-light text-gray-700">Fatora System</h1>
          <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-5 rounded shadow-sm transition-colors">
            show Model
          </button>
        </div>

        
        <div className="shadow-xl rounded-lg overflow-hidden border border-slate-700">
          <div className=" overflow-x-auto">

          
          <table className="w-full text-center border-collapse min-w-[600px]">
            
            
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 border-r border-slate-700 whitespace-nowrap">-</th>
                <th className="p-4 border-r border-slate-700 whitespace-nowrap">Phones Names</th>
                <th className="p-4 border-r border-slate-700 whitespace-nowrap">Phones Price</th>
                <th className="p-4 border-r border-slate-700 whitespace-nowrap">Phones Qts</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

           
            <tbody className="bg-slate-800 text-slate-200">
              {phones.map((phone, index) => (
                <tr key={index} className="border-b border-slate-700 hover:bg-slate-700 transition duration-150">
                  <td className="p-3 border-r border-slate-700">{index + 1}</td>
                  <td className="p-3 border-r border-slate-700 font-medium text-white">{phone.name}</td>
                  <td className="p-3 border-r border-slate-700 font-bold">{phone.price}</td>
                  <td className="p-3 border-r border-slate-700 font-bold">{phone.qty}</td>
                  <td className="p-3 flex justify-center items-center gap-2">
                    
                    <button className="bg-rose-500 hover:bg-rose-600 text-white p-2 rounded shadow transition-colors">
                      <i class="fa-solid fa-trash"></i>
                    </button>
                    
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded shadow transition-colors">
                    <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
               </div> 
          
          <div className="bg-slate-700 text-white text-center py-4 text-lg font-bold border-t border-slate-600">
            Total : 26850
          </div>
        </div>

      </div>
    </div>

    </>
)
}