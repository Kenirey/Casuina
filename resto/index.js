function showPage(pageId){
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = 'none'     
      })
      document.getElementById(pageId).style.display ="flex"
}
document.querySelectorAll('.page').forEach(page => {
  page.style.display = 'none'
})
document.getElementById('home').style.display = 'flex'



let buyCart = document.querySelectorAll('.Buy-cart');
let addCart = document.querySelectorAll('.Add-cart');
let plusone = 0;
const submit = document.getElementById("submitBtn");
let reserve =  JSON.parse(localStorage.getItem("key")) ||  []



buyCart.forEach(button =>{
  button.addEventListener("click", ()=>{

    alert("Wala pa akong backend bro!")
  })
})

addCart.forEach(button =>{
  button.addEventListener("click", ()=>{

    plusone++
    document.getElementById("reserveCount").textContent = plusone

  })
})

submit.addEventListener("click", function(){

let userName = document.getElementById("userName").value
let userContact = Number(document.getElementById("userContact").value)
let userdate = document.getElementById('userDate').value
let userQuantity = Number(document.getElementById('userQuantity').value)

if(userName !==null && userName !=="" && !isNaN(userContact)&& userdate !== null && userdate !=="" && !isNaN(userQuantity)){

  reserve.push(
{    name: userName, contact: userContact, date: userdate, quantity: userQuantity
}  )
  document.getElementById('userName').value = ""
   document.getElementById('userContact').value = ""
    document.getElementById('userDate').value = ""
     document.getElementById('userQuantity').value = ""

     localStorage.setItem("key", JSON.stringify(reserve))
     localStorage.getItem("key")
     JSON.parse(localStorage.getItem("key"))
     console.log(reserve)
  alert('Schedule Added!')
  tableRender()
}
else{
  alert("Tapusin mo muna ang input")
}
})

function tableRender(){
  let tbody = document.getElementById('tbody')

tbody.innerHTML = reserve.map((guess, index)=>`
  <tr>
    <td>${index + 1}</td>
    <td>${guess.name}</td>
    <td>${guess.date}</td>
    <td>${guess.quantity}</td>
    <td class = "actions">
      <button onclick="deletebtn(${index})">Delete</button>
      <button onclick="Edit(${index})">Edit</button>
    
    </td>

  
  
  
  </tr>


`).join('')
}
function deletebtn(index){

  reserve = reserve.filter((item,i)=>i!==index)
  localStorage.setItem("key", JSON.stringify(reserve))
  tableRender()
 


}

function Edit(index){

    let newName = prompt("Enter new Guest name: ", reserve[index].name)
    let newDate = prompt("Set New Schedule: ", reserve[index].date)
    let newQuantity = prompt("Enter new Quantity of Guest(s): ", reserve[index].quantity)

 

    if (newName !== null && newName !=="" &&newDate !== null && newDate !== null && !isNaN(newQuantity)) {
        reserve[index].name = newName
        reserve[index].date = newDate
        reserve[index].quantity =Number( newQuantity)
        tableRender()
        localStorage.setItem("key", JSON.stringify(reserve))
        
    }



}
tableRender()


