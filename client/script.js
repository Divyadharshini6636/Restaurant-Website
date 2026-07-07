const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if(!loggedInUser){

window.location.href="login.html";

}   
   async function loadMenu() {
    const response = await fetch("http://localhost:5000/menu");
    const menu = await response.json();

    console.log(menu);
}

loadMenu();
   let cart = [];
    let total = 0;

    function addToCart(item, price) {
      const existing = cart.find(c => c.item === item);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({item, price, quantity: 1});
      }
      calculateTotal();
      displayCart();
const count = cart.reduce((sum, item) => sum + item.quantity, 0);
document.getElementById("cart-count").textContent = count;

    }

    function updateQuantity(item, qty) {
      const product = cart.find(c => c.item === item);
      if (product) {
        product.quantity = parseInt(qty);
        if (product.quantity <= 0) {
          cart = cart.filter(c => c.item !== item);
        }
      }
      calculateTotal();
      displayCart();
    }

    function removeItem(item) {
      cart = cart.filter(c => c.item !== item);
      calculateTotal();
      displayCart();
    }

    function calculateTotal() {
      total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
    }
    function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';

    cart.forEach(c => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${c.item} - ₹${c.price} x
            <input type="number" value="${c.quantity}" min="1"
                onchange="updateQuantity('${c.item}', this.value)">
            <button onclick="removeItem('${c.item}')">❌ Remove</button>
        `;
        cartItems.appendChild(li);
    });

    document.getElementById("total").textContent = total;

    // Update cart count
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").textContent = count;
    localStorage.setItem("cart", JSON.stringify(cart));
}
async function placeOrder() {

    if (cart.length == 0) {
        showPopup("Your cart is empty!");
        return;
    }

    const customer = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const payment = document.getElementById("paymentMethod").value;

    if (customer.trim() === "") {
        showPopup("❌ Please enter Customer Name");
        return;
    }

    if (phone.trim() === "") {
        showPopup("❌ Please enter Phone Number");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showPopup("❌ Phone Number must contain exactly 10 digits");
        return;
    }
const user = JSON.parse(localStorage.getItem("loggedInUser"));
    const order = {
        customer,
         email: user.email,
        phone,
        payment,
        cart,
        total
    };

    try {

        const response = await fetch("http://localhost:5000/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(order)
        });

        const data = await response.json();

        console.log(data);

        if (response.ok) {

            showPopup("✅ Order Placed Successfully!");

            document.getElementById("printBtn").style.display = "inline-block";
            document.getElementById("downloadBtn").style.display = "inline-block";

        } else {
            showPopup(data.message);
        }

    } catch (err) {
        console.error(err);
        showPopup("Server Connection Failed");
    }
}
    function printBill() {
    if (cart.length === 0) {
        showPopup("Your cart is empty!");
        return;
    }

    let bill = "🧾 Indian Spice Restaurant Bill\n\n";
    const orderNo=Math.floor(Math.random()*100000);

bill+="Order No : "+orderNo+"\n";
const date = new Date();

bill += "Date : " + date.toLocaleDateString("en-GB") + "\n";
bill += "Time : " + date.toLocaleTimeString("en-IN") + "\n\n";
    const customer=document.getElementById("customerName").value;

const phone=document.getElementById("customerPhone").value;
const payment=document.getElementById("paymentMethod").value;


bill+="Customer : "+customer+"\n";
bill+="Phone : "+phone+"\n";
bill+="Payment : "+payment+"\n\n";

    cart.forEach(c => {
        bill += `${c.item} x ${c.quantity} = ₹${c.price * c.quantity}\n`;
    });

    bill += `\n-----------------------\n`;
    const gst=total*0.05;

let discount=0;

if(total>=1000){
    discount=total*0.10;
}

const grandTotal=total+gst-discount;

bill+="--------------------------\n";

bill+="Subtotal : ₹"+total+"\n";

bill+="GST (5%) : ₹"+gst.toFixed(2)+"\n";
bill+="Discount : ₹"+discount.toFixed(2)+"\n";

bill+="Grand Total : ₹"+grandTotal.toFixed(2);

    const printWindow = window.open("", "", "width=400,height=600");
    printWindow.document.write("<pre>" + bill + "</pre>");
    printWindow.document.close();
    printWindow.print();
    showPopup("✅ Thank you for visiting Indian Spice Restaurant!");

    // Clear cart after printing
    setTimeout(() => {
        cart = [];
        total = 0;

        document.getElementById("cart-items").innerHTML = "";
        document.getElementById("total").textContent = "0";
        document.getElementById("cart-count").textContent = "0";
        document.getElementById("customerName").value = "";
document.getElementById("customerPhone").value = "";
    }, 500);
}
 function searchMenu() {

    const input = document.getElementById("search").value.toLowerCase();

    const items = document.querySelectorAll(".item");

    items.forEach(item => {

        const food = item.querySelector("h3").textContent.toLowerCase();

        if (food.includes(input)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });
}
function showPopup(message){
    document.getElementById("popupMessage").innerText = message;
    document.getElementById("popup").style.display = "block";
}

function closePopup(){
    document.getElementById("popup").style.display = "none";
}
function downloadBill(){

    let bill="Indian Spice Restaurant\n\n";

    cart.forEach(item=>{

        bill+=`${item.item} x ${item.quantity}=₹${item.price*item.quantity}\n`;

    });

    bill+="\nTotal : ₹"+total;

    const blob=new Blob([bill],{type:"text/plain"});

    const a=document.createElement("a");

    a.href=URL.createObjectURL(blob);

    a.download="Bill.txt";

    a.click();

}
function filterMenu(category) {

    const items = document.querySelectorAll(".menu .item");

    items.forEach(item => {

        if (category === "all") {
            item.style.display = "block";
        }
        else if (item.classList.contains(category)) {
            item.style.display = "block";
        }
        else {
            item.style.display = "none";
        }

    });

}
async function viewOrders() {

    try {

        const response = await fetch("http://localhost:5000/orders");

        if (!response.ok) {
            throw new Error("Cannot fetch orders");
        }

        const orders = await response.json();

        let html = "<h3>Previous Orders</h3>";

        if (orders.length === 0) {
            html += "<p>No Orders Found.</p>";
        } else {

            orders.forEach(order => {

                html += `
                <div style="border:1px solid #ccc;padding:10px;margin:10px;">
                    <b>${order.customer}</b><br>
                    ${order.phone}<br>
                    Payment : ${order.payment}<br>
                    Total : ₹${order.total}
                </div>
                `;

            });

        }

        document.getElementById("orderHistory").innerHTML = html;

    } catch (err) {

        console.log(err);

        showPopup("❌ Unable to load Order History");

    }

}