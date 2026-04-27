let btn = document.getElementById("btn");
let msg = document.getElementById("msg");
let list = document.getElementById("list");

let employees = [];
let id = 1;

btn.addEventListener("click", () => {
    let nameval = document.getElementById("name").value;
    let profval = document.getElementById("prof").value;
    let ageval = document.getElementById("age").value;

    if (nameval === "" || profval === "" || ageval === "") {
        msg.innerText =
            "Error : Please Make sure All the fields are filled before adding an employee";
        msg.style.color = "red";
        return;
    }

    msg.innerText = "Success : Employee Added";
    msg.style.color = "green";

    let obj = {
        id: id++,
        name: nameval,
        profession: profval,
        age: ageval
    };

    employees.push(obj);

    showEmployees();

    document.getElementById("name").value = "";
    document.getElementById("prof").value = "";
    document.getElementById("age").value = "";
});

function showEmployees() {
    list.innerHTML = "<h2>Added Employees</h2>";

    if (employees.length === 0) {
        list.innerHTML += "<p>You have 0 Employees Added</p>";
        return;
    }

    employees.forEach((emp) => {
        let div = document.createElement("div");

        div.style.display = "flex";
        div.style.alignItems = "center";
        div.style.gap = "10px";
        div.style.marginTop = "15px";

        div.innerHTML = `
            <div style="
                border:1px solid white;
                border-radius:30px;
                padding:15px;
                width:450px;
                display:flex;
                justify-content:space-around;
                color:white;
            ">
                <span>${emp.id}.</span>
                <span>${emp.name}</span>
                <span>${emp.profession}</span>
                <span>${emp.age}</span>
            </div>

            <button onclick="deleteEmp(${emp.id})"
            style="border-radius:25px; padding:10px 25px;">
            Delete
            </button>
        `;

        list.appendChild(div);
    });
}

function deleteEmp(id) {
    employees = employees.filter((emp) => emp.id !== id);
    showEmployees();
}cd `cd`