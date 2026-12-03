let users = [];

// Switch between Registration and Users
function showSection(section) {
    document.getElementById("formSection").classList.add("d-none");
    document.getElementById("userSection").classList.add("d-none");

    document.getElementById(section).classList.remove("d-none");
}

// Password Strength
function checkPassword() {

    let password = document.getElementById("password").value;
    let bar = document.getElementById("strengthBar");
    let text = document.getElementById("strengthText");

    if (password.length < 4) {
        bar.style.width = "30%";
        bar.className = "progress-bar bg-danger";
        text.innerHTML = "Weak Password";
    }
    else if (password.length < 8) {
        bar.style.width = "60%";
        bar.className = "progress-bar bg-warning";
        text.innerHTML = "Medium Password";
    }
    else {
        bar.style.width = "100%";
        bar.className = "progress-bar bg-success";
        text.innerHTML = "Strong Password";
    }

}

// Register User
document.getElementById("userForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    // Clear Errors
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    ageError.innerHTML = "";
    confirmError.innerHTML = "";

    let valid = true;

    if(name.length < 3){
        nameError.innerHTML = "Enter at least 3 characters";
        valid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        emailError.innerHTML = "Invalid Email";
        valid = false;
    }

    if(age < 18){
        ageError.innerHTML = "Age must be 18+";
        valid = false;
    }

    if(password != confirm){
        confirmError.innerHTML = "Passwords do not match";
        valid = false;
    }

    if(!valid) return;

    users.push({
        name,
        email,
        age
    });

    displayUsers();

    this.reset();

    strengthBar.style.width = "0%";
    strengthText.innerHTML = "";

    alert("User Registered Successfully!");

});

// Display Users
function displayUsers(){

    let output = "";

    users.forEach((user,index)=>{

        output += `
        <div class="col-md-6">
            <div class="user-card">
                <h5>${user.name}</h5>
                <p>📧 ${user.email}</p>
                <p>🎂 Age : ${user.age}</p>

                <button
                class="delete-btn"
                onclick="deleteUser(${index})">
                Delete
                </button>

            </div>
        </div>
        `;

    });

    document.getElementById("userList").innerHTML = output;

}

// Delete User
function deleteUser(index){

    users.splice(index,1);

    displayUsers();

}

// Search User
document.getElementById("search").addEventListener("keyup",function(){

    let value = this.value.toLowerCase();

    let cards = document.querySelectorAll(".user-card");

    cards.forEach(card=>{

        if(card.innerText.toLowerCase().includes(value)){
            card.parentElement.style.display="block";
        }
        else{
            card.parentElement.style.display="none";
        }

    });

});