let orderList = [];

// Create Order
function createOrder() {
    const order = {
        id: Number(document.getElementById("oid").value),
        restaurant: document.getElementById("rname").value,
        items: Number(document.getElementById("count").value),
        distance: Number(document.getElementById("dist").value),
        paid: document.getElementById("paidStatus").checked
    };

    if (!order.id || !order.restaurant || !order.items || !order.distance) {
        alert("All fields are required");
        return;
    }

    orderList.push(order);
    alert("Order added");
    showOrders();
}

// Display Orders
function showOrders() {
    const container = document.getElementById("orderContainer");
    container.innerHTML = "";

    if (orderList.length === 0) {
        container.innerHTML = "<p>No orders yet</p>";
        return;
    }

    orderList.forEach(o => {
        container.innerHTML += `
            <div class="orderBox">
                <img src="https://images.unsplash.com/photo-1555992336-03a23c6b0a57">
                <div>
                    <p><b>ID:</b> ${o.id}</p>
                    <p><b>Restaurant:</b> ${o.restaurant}</p>
                    <p><b>Items:</b> ${o.items}</p>
                    <p><b>Paid:</b> ${o.paid}</p>
                    <p><b>Distance:</b> ${o.distance} KM</p>
                </div>
            </div>
        `;
    });
}

// Filter Orders
function applyFilter() {
    const status = document.getElementById("payFilter").value === "true";
    const maxKm = Number(document.getElementById("limit").value);

    const result = document.getElementById("result");
    result.innerHTML = "<h3>Filtered Result</h3>";

    const filtered = orderList.filter(o =>
        o.paid === status && o.distance <= maxKm
    );

    if (filtered.length === 0) {
        result.innerHTML += "<p>No matching orders</p>";
        return;
    }

    filtered.forEach(o => {
        result.innerHTML += `<p>Order ${o.id} → ${o.distance} KM</p>`;
    });
}

// Assign Nearest Delivery
function assignNearest() {
    const maxKm = Number(document.getElementById("limit").value);
    const result = document.getElementById("result");

    const pendingOrders = orderList.filter(o =>
        !o.paid && o.distance <= maxKm
    );

    if (pendingOrders.length === 0) {
        result.innerHTML = "<p>No order available</p>";
        return;
    }

    pendingOrders.sort((a, b) => a.distance - b.distance);

    pendingOrders[0].paid = true;

    result.innerHTML = `
        <p>
            ✅ Assigned Order ID: <b>${pendingOrders[0].id}</b><br>
            Distance: ${pendingOrders[0].distance} KM
        </p>
    `;

    showOrders();
}
