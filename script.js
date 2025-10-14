/*const res=fetch("https://jsonplaceholder.typicode.com/posts")
.then(res=>res.json())
.then(data=>console.log(data))
.catch(error=>console.log(error));
*/

/*async function apicall(){
const res=await fetch("https://jsonplaceholder.typicode.com/posts")    
const data=await res.json();
console.log(data);
}
apicall();


async function apicall(){
    try{
        const res=await fetch("https://jsonplaceholder.typicode.com/posts")    
const data=await res.json();
console.log(data);
    }
    catch(error){
        console.log(error);
    }
}
apicall();


async function apicall(){
    try{
            const res=await fetch("https://jsonplaceholder.typicode.com/users");
            const data=await res.json();
            for(let i=0;i<data.length;i++){
                console.log(data[i].id,data[i].email,data[i].address.city,data[i].company);
            }
    }catch(error){
        console.log(error);
    }
}
apicall()*/

//session task:-

const division = document.createElement("div");

async function ele() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    // add flex layout once
    division.classList.add("flex", "flex-wrap", "gap-10", "justify-center", "p-10");

    for (let i = 0; i < data.length; i++) {
      const div = document.createElement("div");

      div.innerHTML = `
        <div class="flex flex-col bg-white shadow-sm border border-slate-200 rounded-lg my-6 w-96 hover:shadow-xl transition-all">
          <div class="m-2.5 overflow-hidden rounded-md h-80 flex justify-center items-center bg-gray-50">
            <img class="w-full h-full object-contain" src="${data[i].image}" alt="${data[i].title}" />
          </div>
          <div class="p-6 text-center">
            <h4 class="mb-1 text-xl font-semibold text-slate-800">${data[i].title}</h4>
            <p class="text-sm font-semibold text-slate-500 uppercase">${data[i].category}</p>
            <p class="text-blue-600 font-bold text-lg mb-2">$${data[i].price}</p>
            <p class="text-sm font-normal text-slate-500 line-clamp-3">${data[i].description}</p>
            <h4 class="mt-3 text-yellow-500 font-semibold">⭐ ${data[i].rating.rate} (${data[i].rating.count})</h4>
          </div>
        <div class="flex justify-center p-6 pt-2 gap-7 border-t">
  <button
    class="min-w-32 rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 cursor-pointer hover:scale-105 active:scale-95">
    Add to Cart
  </button>
</div>
        </div>
      `;

      division.append(div);
    }

    document.body.append(division);
  } catch (error) {
    console.log(error);
  }
}
ele();
