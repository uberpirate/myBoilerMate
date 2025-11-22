// Elements
const home = document.getElementById('home');
const boilersSection = document.getElementById('boilers-section');
const customersSection = document.getElementById('customers-section');
const modelsScreen = document.getElementById('models-screen');
const popup = document.getElementById('popup');
const editOverlay = document.getElementById('edit-overlay');

// Customers storage
function getCustomers() {
  const data = localStorage.getItem('boiler-customers');
  return data ? JSON.parse(data) : [];
}
function saveCustomers(arr) {
  localStorage.setItem('boiler-customers', JSON.stringify(arr));
}

// Open sections
document.getElementById('boilers-btn').onclick = () => {
  home.classList.add('hidden');
  boilersSection.classList.remove('hidden');
  showManufacturers();
};
document.getElementById('customers-btn').onclick = () => {
  home.classList.add('hidden');
  customersSection.classList.remove('hidden');
  showCustomers();
};

// Back buttons
document.querySelectorAll('.back-btn').forEach(b => b.onclick = () => {
  document.querySelectorAll('#boilers-section, #customers-section, #models-screen')
          .forEach(s => s.classList.add('hidden'));
  home.classList.remove('hidden');
});

// Close popups
document.getElementById('close-popup').onclick = () => popup.classList.add('hidden');
document.getElementById('close-edit').onclick = () => editOverlay.classList.add('hidden');

// =============== BOILERS ===============
function showManufacturers() {
  const grid = document.getElementById('manufacturers-grid');
  grid.innerHTML = '';
  Object.keys(boilerData).forEach(key => {
    const btn = document.createElement('button');
    btn.className = 'big-btn';
    btn.textContent = boilerData[key].name;
    btn.onclick = () => showModels(key);
    grid.appendChild(btn);
  });
}

function showModels(key) {
  const data = boilerData[key];
  document.getElementById('manufacturer-title').textContent = data.name;
  const list = document.getElementById('models-list');
  list.innerHTML = '';
  Object.keys(data.models).forEach(modelName => {
    const btn = document.createElement('button');
    btn.className = 'model-btn';
    btn.textContent = modelName;
    btn.onclick = () => {
      document.getElementById('popup-title').textContent = modelName;
      let html = '';
      for (const [k, v] of Object.entries(data.models[modelName])) {
        html += `<strong>${k}:</strong> ${v}<br><br>`;
      }
      document.getElementById('popup-info').innerHTML = html;
      popup.classList.remove('hidden');
    };
    list.appendChild(btn);
  });
  boilersSection.classList.add('hidden');
  modelsScreen.classList.remove('hidden');
}

// =============== CUSTOMERS ===============
let editingIndex = -1;

function showCustomers() {
  const list = document.getElementById('customers-list');
  list.innerHTML = '';
  let customers = getCustomers();
  customers.sort((a,b) => a.name.localeCompare(b.name));

  if (customers.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:#888;">No customers yet – tap + to add one</p>';
    return;
  }

  customers.forEach((c, i) => {
    const div = document.createElement('button');
    div.className = 'model-btn';
    div.innerHTML = `<strong>${c.name}</strong><br><small>${c.address || 'No address'}</small>`;
    div.onclick = () => showCustomerDetail(c, i);
    list.appendChild(div);
  });
}

function showCustomerDetail(cust, index) {
  document.getElementById('popup-title').textContent = cust.name;
  const info = `
    <strong>Phone:</strong> ${cust.phone || '-'}<br><br>
    <strong>Address:</strong> ${cust.address || '-'}<br><br>
    <strong>Boiler:</strong> ${cust.boiler || '-'}<br><br>
    <strong>Next Service Due:</strong> ${cust.serviceDue || '-'}<br><br>
    <strong>Notes:</strong> ${cust.notes || '-'}<br><br>
    <button id="edit-this-cust" style="margin-top:20px;padding:15px;background:#0066ff;color:white;border:none;border-radius:8px;width:100%;">
      Edit Customer
    </button>
  `;
  document.getElementById('popup-info').innerHTML = info;
  popup.classList.remove('hidden');
  document.getElementById('edit-this-cust').onclick = () => {
    popup.classList.add('hidden');
    openEditForm(cust, index);
  };
}

// Add new
document.getElementById('add-customer-btn').onclick = () => {
  editingIndex = -1;
  document.getElementById('edit-title').textContent = 'Add New Customer';
  document.getElementById('edit-form').reset();
  document.getElementById('delete-customer').style.display = 'none';
  editOverlay.classList.remove('hidden');
};

function openEditForm(cust, index) {
  editingIndex = index;
  document.getElementById('edit-title').textContent = 'Edit Customer';
  document.getElementById('edit-name').value = cust.name || '';
  document.getElementById('edit-phone').value = cust.phone || '';
  document.getElementById('edit-address').value = cust.address || '';
  document.getElementById('edit-boiler').value = cust.boiler || '';
  document.getElementById('edit-service-due').value = cust.serviceDue || '';
  document.getElementById('edit-notes').value = cust.notes || '';
  document.getElementById('delete-customer').style.display = 'block';
  editOverlay.classList.remove('hidden');
}

// Save
document.getElementById('edit-form').onsubmit = e => {
  e.preventDefault();
  const newCust = {
    name: document.getElementById('edit-name').value.trim(),
    phone: document.getElementById('edit-phone').value.trim(),
    address: document.getElementById('edit-address').value.trim(),
    boiler: document.getElementById('edit-boiler').value.trim(),
    serviceDue: document.getElementById('edit-service-due').value,
    notes: document.getElementById('edit-notes').value.trim()
  };
  let customers = getCustomers();
  if (editingIndex === -1) customers.push(newCust);
  else customers[editingIndex] = newCust;
  saveCustomers(customers);
  editOverlay.classList.add('hidden');
  showCustomers();
};

// Delete
document.getElementById('delete-customer').onclick = () => {
  if (confirm('Permanently delete this customer?')) {
    let customers = getCustomers();
    customers.splice(editingIndex, 1);
    saveCustomers(customers);
    editOverlay.classList.add('hidden');
    showCustomers();
  }
};