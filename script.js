// ============================================
// CLINIC QUEUE SYSTEM — shared logic
// ============================================

// --- Storage helpers ---

function getQueue() {
  return JSON.parse(localStorage.getItem('clinicQueue') || '[]');
}

function saveQueue(queue) {
  localStorage.setItem('clinicQueue', JSON.stringify(queue));
}

// --- Patient booking page logic ---

function initBookingPage() {
  const bookBtn = document.getElementById('bookBtn');
  if (!bookBtn) return; // not on this page

  bookBtn.addEventListener('click', function() {
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const time = document.getElementById('timeSlot').value;

    if (!name || !phone || !time) {
      alert('Please fill in all fields.');
      return;
    }

    const queue = getQueue();
    const booking = {
      id: Date.now(),
      number: queue.length + 1,
      name: name,
      phone: phone,
      time: time,
      status: 'Waiting',
      bookedAt: new Date().toISOString()
    };

    queue.push(booking);
    saveQueue(queue);

    // Show confirmation
    document.getElementById('confirmation').classList.remove('hidden');
    document.getElementById('queueNumber').textContent = booking.number;
    document.getElementById('bookingDetails').textContent =
      name + ' · ' + time + ' · ' + phone;

    // Clear form
    document.getElementById('patientName').value = '';
    document.getElementById('patientPhone').value = '';
    document.getElementById('timeSlot').value = '';
  });
}

// --- Staff dashboard logic ---

function initStaffPage() {
  const queueList = document.getElementById('queueList');
  if (!queueList) return; // not on this page

  renderQueue();

  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', renderQueue);
  }

  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      if (confirm('Clear all bookings? This cannot be undone.')) {
        saveQueue([]);
        renderQueue();
      }
    });
  }
}

function renderQueue() {
  const queueList = document.getElementById('queueList');
  const queue = getQueue();

  if (queue.length === 0) {
    queueList.innerHTML = '<p style="text-align:center;color:#777;">No bookings yet.</p>';
    return;
  }

  queueList.innerHTML = '';

  queue.forEach(function(booking) {
    const card = document.createElement('div');
    card.className = 'card';

    let statusClass = 'status-waiting';
    if (booking.status === 'In Consultation') statusClass = 'status-consultation';
    if (booking.status === 'Completed') statusClass = 'status-completed';

    let actions = '';
    if (booking.status === 'Waiting') {
      actions = '<button class="call" onclick="updateStatus(' + booking.id + ', \'In Consultation\')">Call patient</button>';
    } else if (booking.status === 'In Consultation') {
      actions = '<button class="done" onclick="updateStatus(' + booking.id + ', \'Completed\')">Mark done</button>';
    }

    card.innerHTML =
      '<h3>#' + booking.number + ' — ' + booking.name + '</h3>' +
      '<p class="meta">' + booking.time + ' · ' + booking.phone + '</p>' +
      '<span class="status-badge ' + statusClass + '">' + booking.status + '</span>' +
      '<div class="card-actions">' + actions + '</div>';

    queueList.appendChild(card);
  });
}

function updateStatus(id, newStatus) {
  const queue = getQueue();
  const booking = queue.find(function(b) { return b.id === id; });
  if (!booking) return;

  // Enforce forward-only status
  const order = ['Waiting', 'In Consultation', 'Completed'];
  const currentIndex = order.indexOf(booking.status);
  const newIndex = order.indexOf(newStatus);

  if (newIndex <= currentIndex) {
    alert('Status can only move forward.');
    return;
  }

  booking.status = newStatus;
  saveQueue(queue);
  renderQueue();
}

// --- Init on page load ---

document.addEventListener('DOMContentLoaded', function() {
  initBookingPage();
  initStaffPage();
});
