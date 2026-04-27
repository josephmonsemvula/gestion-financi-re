// Charger les données au démarrage
document.addEventListener('DOMContentLoaded', () => {
    displayUsers();
});

let users = JSON.parse(localStorage.getItem('myAppUsers')) || [];

function addUser() {
    const name = document.getElementById('userName').value;
    const id = document.getElementById('userId').value;

    if (name && id) {
        const newUser = { name, id };
        users.push(newUser);
        localStorage.setItem('myAppUsers', JSON.stringify(users)); // Sauvegarde permanente
        
        document.getElementById('userName').value = '';
        document.getElementById('userId').value = '';
        displayUsers();
    } else {
        alert("Veuillez remplir tous les champs");
    }
}

function displayUsers(data = users) {
    const list = document.getElementById('userList');
    list.innerHTML = '';
    
    data.forEach(user => {
        list.innerHTML += `
            <div class="user-item">
                <strong>${user.name}</strong> <br>
                <small>ID: ${user.id}</small>
            </div>
        `;
    });
}

function filterUsers() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = users.filter(u => 
        u.name.toLowerCase().includes(term) || u.id.toLowerCase().includes(term)
    );
    displayUsers(filtered);
}