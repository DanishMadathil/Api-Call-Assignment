
const apiUrl = 'https://jsonplaceholder.typicode.com/todos/1';

// Fetch contacts
async function fetchContacts() {
    try {
        const response = await fetch(apiUrl);
        const contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        console.error('Error fetching contacts:', error);
    }
}


function displayContacts(contacts) {
    const contactsList = document.getElementById('contacts');
    contactsList.innerHTML = '';
    contacts.forEach(contact => {
        const li = document.createElement('li');
        li.textContent = `${contact.name} - ${contact.phone}`;
        const updateBtn = document.createElement('button');
        updateBtn.textContent = 'Update';
        updateBtn.onclick = () => updateContact(contact.id);
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteContact(contact.id);
        li.appendChild(updateBtn);
        li.appendChild(deleteBtn);
        contactsList.appendChild(li);
    });
}

// Add contact
document.getElementById('addBtn').addEventListener('click', async () => {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone }),
        });
        const newContact = await response.json();
        console.log('Contact added:', newContact);
        fetchContacts();
    } catch (error) {
        console.error('Error adding contact:', error);
    }
});

// Update contact
async function updateContact(id) {
    const name = prompt('Enter new name:');
    const phone = prompt('Enter new phone:');
    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone }),
        });
        const updatedContact = await response.json();
        console.log('Contact updated:', updatedContact);
        fetchContacts();
    } catch (error) {
        console.error('Error updating contact:', error);
    }
}

// Delete contact
async function deleteContact(id) {
    try {
        await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
        console.log('Contact deleted');
        fetchContacts();
    } catch (error) {
        console.error('Error deleting contact:', error);
    }
}

// Search contact
document.getElementById('searchBtn').addEventListener('click', async () => {
    const query = document.getElementById('search').value;
    try {
        const response = await fetch(`${apiUrl}?name_like=${query}`);
        const contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        console.error('Error searching contacts:', error);
    }
});


fetchContacts();

