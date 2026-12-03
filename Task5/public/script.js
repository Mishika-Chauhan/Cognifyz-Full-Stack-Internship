const form = document.getElementById("userForm");
const userList = document.getElementById("userList");
const totalUsers = document.getElementById("totalUsers");
const totalEmails = document.getElementById("totalEmails");
const message = document.getElementById("message");
const search = document.getElementById("search");

let editId = null;
let users = [];

// Load Users
async function loadUsers() {

    const response = await fetch("/api/users");
    users = await response.json();

    displayUsers(users);

    totalUsers.innerHTML = users.length;
    totalEmails.innerHTML = users.length;

}

// Display Users
function displayUsers(data) {

    userList.innerHTML = "";

    if(data.length===0){

        userList.innerHTML=`
        <div class="text-center text-muted p-4">
            <h5>No Users Found</h5>
        </div>
        `;

        return;
    }

    data.forEach(user=>{

        userList.innerHTML += `

        <div class="user-card">

            <div class="user-info">

                <div class="avatar">
                    ${user.name.charAt(0).toUpperCase()}
                </div>

                <div>

                    <h5>${user.name}</h5>

                    <p>📧 ${user.email}</p>

                </div>

            </div>

            <div class="actions">

                <button
                class="btn btn-warning btn-sm"
                onclick="editUser('${user.id}','${user.name}','${user.email}')">

                ✏ Edit

                </button>

                <button
                class="btn btn-danger btn-sm"
                onclick="deleteUser('${user.id}')">

                🗑 Delete

                </button>

            </div>

        </div>

        `;

    });

}

// Save User
form.addEventListener("submit",async(e)=>{

    e.preventDefault();

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;

    const user={name,email};

    if(editId){

        await fetch(`/api/users/${editId}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(user)

        });

        showMessage("User Updated Successfully","success");

        editId=null;

    }

    else{

        await fetch("/api/users",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(user)

        });

        showMessage("User Added Successfully","success");

    }

    form.reset();

    loadUsers();

});

// Edit User
function editUser(id,name,email){

    editId=id;

    document.getElementById("name").value=name;

    document.getElementById("email").value=email;

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// Delete User
async function deleteUser(id){

    if(confirm("Delete this user?")){

        await fetch(`/api/users/${id}`,{

            method:"DELETE"

        });

        showMessage("User Deleted Successfully","danger");

        loadUsers();

    }

}

// Success Alert
function showMessage(text,type){

    message.innerHTML=`

    <div class="alert alert-${type}">

        ${text}

    </div>

    `;

    setTimeout(()=>{

        message.innerHTML="";

    },3000);

}

// Live Search
search.addEventListener("keyup",()=>{

    const value=search.value.toLowerCase();

    const filtered=users.filter(user=>

        user.name.toLowerCase().includes(value) ||

        user.email.toLowerCase().includes(value)

    );

    displayUsers(filtered);

});

// Load Users on Start
loadUsers();