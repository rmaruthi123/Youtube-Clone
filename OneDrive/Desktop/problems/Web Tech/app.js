// LOGIN
function login() {
  const username = document.getElementById("username").value;
  const role = document.getElementById("role").value;

  localStorage.setItem("user", JSON.stringify({ username, role }));
  window.location.href = "dashboard.html";
}

// LOAD DASHBOARD
function loadDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("welcome").innerText =
    `Welcome ${user.username} (${user.role})`;

  const content = document.getElementById("content");

  if (user.role === "customer") {
    content.innerHTML = `
      <button onclick="placeOrder()">Place Order</button>
      <button onclick="viewMyOrders()">My Orders</button>
    `;
  }

  if (user.role === "admin") {
    content.innerHTML = `<button onclick="viewAllOrders()">View All Orders</button>`;
  }

  if (user.role === "agent") {
    content.innerHTML = `<button onclick="viewAgentOrders()">My Deliveries</button>`;
  }
}

// PLACE ORDER
function placeOrder() {
  const product = prompt("Enter product name:");
  const address = prompt("Enter delivery address:");

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  const order = {
    id: "ORD" + Math.floor(Math.random() * 1000),
    customer: JSON.parse(localStorage.getItem("user")).username,
    product,
    address,
    status: "Placed",
    agent: "",
  };

  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("Order placed!");
}

// VIEW CUSTOMER ORDERS
function viewMyOrders() {
  const user = JSON.parse(localStorage.getItem("user"));
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let html = "";
  orders
    .filter(o => o.customer === user.username)
    .forEach(o => {
      html += orderCard(o);
    });

  document.getElementById("content").innerHTML = html;
}

// VIEW ALL ORDERS (ADMIN)
function viewAllOrders() {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let html = "";
  orders.forEach(o => {
    html += `
      <div class="card">
        <b>${o.id}</b> - ${o.product} <br>
        Customer: ${o.customer} <br>
        Status: ${o.status} <br>
        Agent: ${o.agent || "Not Assigned"} <br>
        <button onclick="assignAgent('${o.id}')">Assign Agent</button>
      </div>
    `;
  });

  document.getElementById("content").innerHTML = html;
}

// ASSIGN AGENT
function assignAgent(orderId) {
  const agent = prompt("Enter agent name:");
  let orders = JSON.parse(localStorage.getItem("orders"));

  orders.forEach(o => {
    if (o.id === orderId) {
      o.agent = agent;
      o.status = "Shipped";
    }
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  viewAllOrders();
}

// AGENT VIEW
function viewAgentOrders() {
  const user = JSON.parse(localStorage.getItem("user"));
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let html = "";
  orders
    .filter(o => o.agent === user.username)
    .forEach(o => {
      html += `
        <div class="card">
          <b>${o.id}</b> - ${o.product} <br>
          Status: ${o.status} <br>
          ${statusButtons(o.id)}
        </div>
      `;
    });

  document.getElementById("content").innerHTML = html;
}

// UPDATE STATUS
function updateStatus(orderId, newStatus) {
  let orders = JSON.parse(localStorage.getItem("orders"));

  orders.forEach(o => {
    if (o.id === orderId) {
      o.status = newStatus;
    }
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  viewAgentOrders();
}

// STATUS BUTTONS
function statusButtons(orderId) {
  return `
    <button onclick="updateStatus('${orderId}','Packed')">Packed</button>
    <button onclick="updateStatus('${orderId}','Out for Delivery')">Out for Delivery</button>
    <button onclick="updateStatus('${orderId}','Delivered')">Delivered</button>
  `;
}

// ORDER CARD WITH TIMELINE
function orderCard(o) {
  const steps = ["Placed", "Packed", "Shipped", "Out for Delivery", "Delivered"];

  let timeline = steps
    .map(s => `<span class="${o.status === s ? "active" : ""}">${s}</span>`)
    .join("");

  return `
    <div class="card">
      <b>${o.id}</b> - ${o.product} <br>
      Status: ${o.status} <br>
      <div class="timeline">${timeline}</div>
    </div>
  `;
}
