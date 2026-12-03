
// ==================================
// 1. ӨГӨГДӨЛ ХАДГАЛАХ
// ==================================

var orders = JSON.parse(localStorage.getItem("orders")) || [];

var device = JSON.parse(localStorage.getItem("device")) || null;


// ==================================
// 2. ШҮҮЛТҮҮРИЙН ХУГАЦАА ТООЦОХ
// ==================================

var filterMonths = {
    pp: 6,
    carbon: 6,
    ro: 24,
    post: 12
};

var filterNames = {
    pp: "PP Filter",
    carbon: "Carbon Filter",
    ro: "RO Membrane",
    post: "Post Carbon"
};

document.getElementById("trackerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var type = document.getElementById("filterType").value;
    var date = document.getElementById("installDate").value;

    if (!date) {
        alert("Огноогоо сонгоно уу!");
        return;
    }

    var install = new Date(date + "T12:00:00");

    var nextDate = new Date(install);
    nextDate.setMonth(nextDate.getMonth() + filterMonths[type]);

    var today = new Date();
    today.setHours(0, 0, 0, 0);

    var days = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));

    var result = document.getElementById("trackerResult");

    var dateText = nextDate.toLocaleDateString("mn-MN");

    if (days < 0) {

        result.innerHTML =
            "<h3>⚠️ Шүүлтүүр солих хугацаа хэтэрсэн!</h3>" +
            "<p>Шүүлтүүр: " + filterNames[type] + "</p>" +
            "<p>Солих ёстой огноо: " + dateText + "</p>" +
            "<p>Үйлчилгээ захиалахыг зөвлөж байна.</p>";

    } else if (days <= 30) {

        result.innerHTML =
            "<h3>🔔 Шүүлтүүр солих хугацаа ойртлоо!</h3>" +
            "<p>Шүүлтүүр: " + filterNames[type] + "</p>" +
            "<p>Солих огноо: " + dateText + "</p>" +
            "<p>Үлдсэн хугацаа: " + days + " өдөр</p>";

    } else {

        result.innerHTML =
            "<h3>✅ Шүүлтүүр хэвийн байна.</h3>" +
            "<p>Шүүлтүүр: " + filterNames[type] + "</p>" +
            "<p>Дараагийн солих огноо: " + dateText + "</p>" +
            "<p>Үлдсэн хугацаа: " + days + " өдөр</p>";

    }

});


// ==================================
// 3. ҮЙЛЧИЛГЭЭНИЙ ЗАХИАЛГА
// ==================================

document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("customerName").value.trim();
    var phone = document.getElementById("customerPhone").value.trim();
    var address = document.getElementById("customerAddress").value.trim();
    var service = document.getElementById("serviceType").value;
    var date = document.getElementById("bookingDate").value;
    var note = document.getElementById("customerNote").value.trim();

    if (!name || !phone || !address || !service || !date) {
        alert("Шаардлагатай мэдээллээ бүрэн оруулна уу!");
        return;
    }

    var booking = {
        id: Date.now(),
        name: name,
        phone: phone,
        address: address,
        service: service,
        date: date,
        note: note,
        status: "Хүлээгдэж буй"
    };

    orders.push(booking);

    localStorage.setItem("orders", JSON.stringify(orders));

    document.getElementById("bookingMessage").innerHTML =
        "✅ Таны захиалга амжилттай бүртгэгдлээ!";

    document.getElementById("bookingForm").reset();

    showOrders();

});


// ==================================
// 4. ТӨХӨӨРӨМЖ БҮРТГЭХ
// ==================================

document.getElementById("deviceForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("deviceOwner").value.trim();
    var model = document.getElementById("deviceModel").value.trim();
    var date = document.getElementById("deviceDate").value;

    device = {
        name: name,
        model: model,
        date: date
    };

    localStorage.setItem("device", JSON.stringify(device));

    showDevice();

    alert("Төхөөрөмж амжилттай бүртгэгдлээ!");

});


// ==================================
// 5. ТӨХӨӨРӨМЖИЙН МЭДЭЭЛЭЛ ХАРУУЛАХ
// ==================================

function showDevice() {

    var result = document.getElementById("deviceResult");

    if (device == null) {
        result.innerHTML = "<p>Төхөөрөмж бүртгэгдээгүй байна.</p>";
        return;
    }

    result.innerHTML =
        "<h3>Миний төхөөрөмж</h3>" +
        "<p>Хэрэглэгч: " + escapeHTML(device.name) + "</p>" +
        "<p>Загвар: " + escapeHTML(device.model) + "</p>" +
        "<p>Суурилуулсан огноо: " + escapeHTML(device.date) + "</p>";
}


// ==================================
// 6. АДМИН ХЭСЭГ НЭЭХ
// ==================================

document.getElementById("adminToggle").addEventListener("click", function() {

    var content = document.getElementById("adminContent");

    content.hidden = !content.hidden;

    if (content.hidden == false) {
        this.innerText = "Админ хэсэг хаах";
        showOrders();
    } else {
        this.innerText = "Админ хэсэг нээх";
    }

});


// ==================================
// 7. ЗАХИАЛГУУДЫГ ХАРУУЛАХ
// ==================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function showOrders() {

    var list = document.getElementById("orderList");

    list.innerHTML = "";

    if (orders.length == 0) {
        list.innerHTML =
            "<tr><td colspan='6'>Захиалга байхгүй байна.</td></tr>";
        return;
    }

    for (var i = 0; i < orders.length; i++) {

        var order = orders[i];

        var row = document.createElement("tr");

        row.innerHTML =
            "<td>" + escapeHTML(order.name) + "</td>" +
            "<td>" + escapeHTML(order.phone) + "</td>" +
            "<td>" + escapeHTML(order.service) + "</td>" +
            "<td>" + escapeHTML(order.date) + "</td>" +
            "<td>" + escapeHTML(order.status) + "</td>" +
            "<td>" +
            "<button class='action-button' data-action='complete' data-id='" +
            order.id + "'>Дуусгах</button> " +
            "<button class='action-button delete-button' data-action='delete' data-id='" +
            order.id + "'>Устгах</button>" +
            "</td>";

        list.appendChild(row);
    }

}


// ==================================
// 8. ЗАХИАЛГА ӨӨРЧЛӨХ, УСТГАХ
// ==================================

document.getElementById("orderList").addEventListener("click", function(event) {

    var button = event.target;

    if (button.tagName !== "BUTTON") {
        return;
    }

    var id = Number(button.dataset.id);

    var action = button.dataset.action;

    if (action === "complete") {

        for (var i = 0; i < orders.length; i++) {

            if (orders[i].id === id) {
                orders[i].status = "Дууссан";
            }

        }

    }

    if (action === "delete") {

        if (!confirm("Энэ захиалгыг устгах уу?")) {
            return;
        }

        orders = orders.filter(function(order) {
            return order.id !== id;
        });

    }

    localStorage.setItem("orders", JSON.stringify(orders));

    showOrders();

});


// ==================================
// 9. ХУУДАС АЧААЛАХ ҮЕД МЭДЭЭЛЭЛ ХАРУУЛАХ
// ==================================

showDevice();

showOrders();
