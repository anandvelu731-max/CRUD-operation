let editRow = null;

loadStudents();

function loadStudents() {

    fetch("https://9br5njgxbl.execute-api.ap-south-1.amazonaws.com/testing/test")
        .then(response => response.json())
        .then(data => {

            let table = document.getElementById("tab");
            table.innerHTML = "";

            for (let i = 0; i < data.length; i++) {

                let row = document.createElement("tr");

                row.innerHTML = `
                    <td>${data[i].Name}</td>
                    <td>${data[i].ID}</td>
                    <td>${data[i].City}</td>
                    <td>${data[i].Language}</td>

                    <td>
                        <button onclick="editStudent(this)">Edit</button>
                    </td>

                    <td>
                        <button onclick="deleteStudent('${data[i].ID}')">Delete</button>
                    </td>
                `;

                table.appendChild(row);
            }
        })
        .catch(err => console.log(err));
}

function change() {

    let name = document.getElementById("inp1").value.trim();
    let id = document.getElementById("inp2").value;
    let city = document.getElementById("inp3").value;
    let language = document.getElementById("inp4").value;

    // Name validation
    if (name === "") {
        alert("Please enter the student name.");
        document.getElementById("inp1").focus();
        return;
    }

    if (editRow == null) {

        fetch("https://9br5njgxbl.execute-api.ap-south-1.amazonaws.com/testing/test", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ID: id,
                Name: name,
                City: city,
                Language: language
            })
        })
        .then(response => response.json())
        .then(data => {
            alert("Added Successfully");
            loadStudents();
            clearInput();
        })
        .catch(err => console.log(err));

    } else {

        fetch("https://9br5njgxbl.execute-api.ap-south-1.amazonaws.com/testing/test", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ID: id,
                Name: name,
                City: city,
                Language: language
            })
        })
        .then(response => response.json())
        .then(data => {
            alert("Edited Successfully");
            editRow = null;
            loadStudents();
            clearInput();
        })
        .catch(err => console.log(err));
    }
}

function editStudent(button) {

    editRow = button.parentElement.parentElement;

    document.getElementById("inp1").value = editRow.cells[0].innerHTML;
    document.getElementById("inp2").value = editRow.cells[1].innerHTML;
    document.getElementById("inp3").value = editRow.cells[2].innerHTML;
    document.getElementById("inp4").value = editRow.cells[3].innerHTML;

    // Prevent changing ID while editing
    document.getElementById("inp2").disabled = true;
}

function deleteStudent(id) {

    fetch("https://9br5njgxbl.execute-api.ap-south-1.amazonaws.com/testing/test", {

        method: "DELETE",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            ID: id
        })

    })
    .then(response => response.json())
    .then(data => {

        confirm("Deleted Successfully");

        loadStudents();

    })
    .catch(err => console.log(err));
}

function clearInput() {

    document.getElementById("inp1").value = "";
    document.getElementById("inp2").value = "";
    document.getElementById("inp3").value = "";
    document.getElementById("inp4").value = "";

    document.getElementById("inp2").disabled = false;
}

function logout() {

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("login");

        window.location.href = "tablelogin.html";
    }
}