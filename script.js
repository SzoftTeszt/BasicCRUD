// console.log("helló")

// let xhttp =  new XMLHttpRequest();
// xhttp.onreadystatechange = function() {
//     console.log("Ready state:",this.readyState);
//     console.log("Status:", this.status);
//     if ((this.readyState == 4) && (this.status==200))
//     {
//         console.log(this.responseText)
//         //  console.log(xhttp.responseJSON)
//         const o = JSON.parse(this.responseText) 
//         console.log(o)

//         const lista = document.createElement('ul')
//         for (const todo of o) {
//             if (!todo.completed) {
//                 const elem= document.createElement("li")
//                 elem.innerHTML=todo.title
//                 lista.appendChild(elem)
//             }
//         }
//         document.body.appendChild(lista)
//     }
// };
// GET, POST, PUT(PATCH), DELETE
// xhttp.open("GET","https://jsonplaceholder.typicode.com/todos",true);
// xhttp.send();

async function fetchData(){
    const data = await fetch("index.html",   { mode: "no-cors" })
    const o = await data.text() 
    console.log(o)

    // const lista = document.createElement('ul')
    //     for (const todo of o) {
    //         if (!todo.completed) {
    //             const elem= document.createElement("li")
    //             elem.innerHTML=todo.title
    //             lista.appendChild(elem)
    //         }
    //     }
    // document.body.appendChild(lista)
}
fetchData()

const api="http://localhost:5076/api/animals/"

async function readAnimals(){
    const data = await fetch(api)
    const animals = await data.text() 
    document.getElementById("zoo").innerHTML=animals
}
readAnimals()

async function  addAnimal(){
    const allat = {
        name:"Micike",
        breed:"Manul",
        age:10
    }
    const response= await fetch(api,
        {method:"POST", headers:{"Content-type":"application/json"},
        body:JSON.stringify(allat)})
    const data = await response.json()
    console.log(data)
    readAnimals()
}


async function  changeAnimal(){
    const allat = {
        id:3,
        name:"Ödönke",
        breed:"Házimacska",
        age:11
    }

    const response= await fetch(api+"3",
        {method:"PUT", headers:{"Content-type":"application/json"},
        body:JSON.stringify(allat)})
    // const data = await response.json()
    // console.log(data)
    readAnimals()
}


async function  deleteAnimal(){
   
    const response= await fetch(api+"4",
        {method:"DELETE", headers:{"Content-type":"application/json"},
        })
 
    readAnimals()
}
