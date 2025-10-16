var A1= Number(document.getElementById("A1").value.trim());
var A2= Number(document.getElementById("A2").value.trim());
var A3= Number(document.getElementById("A3").value.trim());
var B1= Number(document.getElementById("B1").value.trim());
var B2= Number(document.getElementById("B2").value.trim());
var B3= Number(document.getElementById("B3").value.trim());
var C1= Number(document.getElementById("C1").value.trim());
var C2= Number(document.getElementById("C2").value.trim());
var C3= Number(document.getElementById("C3").value.trim());
var D1= Number(document.getElementById("D1").value.trim());
var D2= Number(document.getElementById("D2").value.trim());
var D3= Number(document.getElementById("D3").value.trim());
var E1= Number(document.getElementById("E1").value.trim());
var E2= Number(document.getElementById("E2").value.trim());
var E3= Number(document.getElementById("E3").value.trim());
const prices = {
  
    A1:20,
    A2: 20,
    A3: 20,
    B1: 20,
    B2: 150,
    B3: 20,
    C1: 20,
    C2:15,
    C3:10,
    D1:5,
    D2:20,
    D3:40,
    E1:40,
    E2:40,
    E3:40,
};

function buyItems() {
  let total = 0;
  let orderDetails = "";
  
  for (let item in prices) {
    let qty = Number(document.getElementById(item).value);
    if (qty > 0) {
      let cost = qty * prices[item];
      total += cost;
      orderDetails += `${item} x ${qty} = ₹${cost}<br>`;
    }
  }
document.getElementById("result").innerHTML = orderDetails;
  
}

