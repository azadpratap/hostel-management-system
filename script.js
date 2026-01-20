document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'http://localhost/project/index.php';
    const guestForm = document.getElementById('guestForm');
    const guestsList = document.getElementById('guestsList');

    
    loadGuests();
    guestForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            roomNumber: parseInt(document.getElementById('roomNumber').value),
            checkInDate: document.getElementById('checkInDate').value,
            checkOutDate: document.getElementById('checkOutDate').value
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            
            if (data.success) {
                guestForm.reset();
                loadGuests();
            } else {
                alert('Error adding guest: ' + data.error);
            }
        } catch (error) {
            alert('Error adding guest: ' + error.message);
        }
    });

    async function loadGuests() {
        try {
            const response = await fetch(API_URL);
            const guests = await response.json();
            
            guestsList.innerHTML = guests.map(guest => `
                <div class="guest-card">
                    <div class="guest-info">
                        <h3>${guest.first_name} ${guest.last_name}</h3>
                        <p>Email: ${guest.email}</p>
                        <p>Phone: ${guest.phone}</p>
                        <p>Room: ${guest.room_number}</p>
                        <p>Check-in: ${guest.check_in_date}</p>
                        <p>Check-out: ${guest.check_out_date}</p>
                    </div>
                    <button class="delete-btn" onclick="deleteGuest(${guest.id})">Delete</button>
                </div>
            `).join('');
        } catch (error) {
            alert('Error loading guests: ' + error.message);
        }
    }

    window.deleteGuest = async (id) => {
        if (!confirm('Are you sure you want to delete this guest?')) return;

        try {
            const response = await fetch(`${API_URL}?id=${id}`, {
                method: 'DELETE'
            });
            
            const data = await response.json();
            
            if (data.success) {
                loadGuests();
            } else {
                alert('Error deleting guest: ' + data.error);
            }
        } catch (error) {
            alert('Error deleting guest: ' + error.message);
        }
    };
});