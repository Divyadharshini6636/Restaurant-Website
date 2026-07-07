const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("name").innerHTML = user.name;
document.getElementById("email").innerHTML = user.email;
document.getElementById("phone").innerHTML = user.phone;

loadOrders();

async function loadOrders() {

    try {

        const response = await fetch("http://localhost:5000/orders");

        const orders = await response.json();

        const myOrders = orders.filter(order => order.email === user.email);

        let html = "";

        if (myOrders.length === 0) {

            html = "<h3>No Orders Yet</h3>";

        } else {

            myOrders.forEach(order => {

                html += `<div class="order-card">`;

                order.cart.forEach(item => {

                    html += `

                    <div class="order-item">

                        <img src="${getFoodImage(item.item)}" class="food-image">

                        <div class="order-details">

                            <h3>${item.item}</h3>

                            <p><b>Quantity :</b> ${item.quantity}</p>

                            <p><b>Price :</b> ₹${item.price}</p>

                            <p><b>Payment :</b> ${order.payment}</p>

                            <p><b>Order Date :</b> ${new Date(order.date).toLocaleDateString()}</p>

                        </div>

                    </div>

                    `;

                });

                html += `

                <div class="order-total">

                    <b>Grand Total : ₹${order.total}</b>

                </div>

                </div>

                `;

            });

        }

        document.getElementById("orders").innerHTML = html;

    }

    catch {

        document.getElementById("orders").innerHTML = "Cannot Load Orders";

    }

}

function getFoodImage(food) {

    const images = {

        "Chicken Biryani":"https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",

        "Paneer Butter Masala":"https://www.indianhealthyrecipes.com/wp-content/uploads/2014/11/paneer-butter-masala-recipe-2.jpg",

        "Masala Dosa":"https://aroundtheyum.com/wp-content/uploads/2025/06/masala-dosa-recipe-.jpg",

        "Idli Sambar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXFIhXiqaaKx0splUZoe7MIWqlYTQVTEF3T9v2SiW9VlU6EPhYwb8tUEY&s=10",

        "Medu Vada":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4P-IEF6ayK9IH-lWAUXujOFDzGL5Vyml4Q2LdTMU9Bg&s=10",

        "Samosa":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYu45g1mR_Lx6IDPfgZs69FjD5zaK3sAMMzDmsA3Hxy4IBF3L6OsheJ54&s=10",

        "Chole Bhature":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuRWJ5E704GpUM42BWI3WGyBny7NSITfejcX5ZhHR8xlt2r906oAFPTRI&s=10",

        "Dal Tadka":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW5D76i67G5eyYnGUu90X-1A6CiCTGaRspm_ER5kQZtA&s=10",

        "Garlic Naan":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5uMTR6A86NPg5l0j1dEUEc0Xck4zM9nsn0LZQFT2LHQ&s=10",

        "Butter Chicken":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWii9t_J_jOIVS5jQYulyFSraW-np9yuE5-Drj07qcUQ&s=10",

        "Fish Curry":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbY1i5JZyULNOkNSc2dVcAzFgHj0M3EE3h3rxDCzyM9A&s=10",

        "Mutton Rogan Josh":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjQOijEosqg--4_biT8KUHvIC9QnAj-RBeRdAX7H9TQw&s=10",

        "Pav Bhaji":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_sLvr6jcOTu5LkbY1krM9DuXwtyepQ5-lQoWEp8E42A&s=10",

        "Aloo Bonda":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyQ7uxbnMrRm85kj9V5m0TV97npo_01RHtMRoiXvDDKQ&s=10",

        "Gulab Jamun":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Ygsz9a_h9duSz4neleWo-3rdlbXFCta2kB5svKjvPg&s=10",

        "Parota":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMNErkGR-hro5_vdsSPyBrhp-FN5SAPy_xeom4DrKYTA&s=10",

        "Meals":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwW7PiNmaL1vVtAc5VxhWM24JOL9EHRiazvnEOkBRVKA&s=10",

        "Mutton Briyani":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa13lYE4u5CMLxOytpdEooSPyXafyY4KnnX6fxZJqXQw&s=10",

        "Ice Cream":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1bYbhRCEQfh9NlQXR6EtYwl63gLUIqwzE3rAL0KIcGw&s=10",

        "Falooda":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtf1sW79ikFRvngjRXLZCoWp26zi9an0VNjT7fvAvoLA&s=10",

        "Milk Shake":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFRakodZh5BXjipoRriUBPgYNNXnm4qtjyJhvTxPmPXQ&s=10"

    };

    return images[food] || "https://via.placeholder.com/100";

}

function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";

}