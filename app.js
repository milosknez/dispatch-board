// ===== Initial Data from Spreadsheet =====
const defaultLoads = [
  {
    id: "7286076",
    loadNumber: "7286076",
    broker: "Arrive Logistics",
    truck: "4827",
    driver: "Janice Sample",
    driverPhone: "",
    statusLocation: "at",
    statusType: "DEL",
    etaValue: "5:00",
    etaStatus: "good",
    currentCity: "Fort Smith, AR",
    stopDate: "3/1",
    stopTime: "10:30 AM",
    pickupCity: "Brewton, AL",
    pickupDate: "7/19",
    pickupTime: "8:00 PM",
    deliveryCity: "Fort Smith, AR",
    deliveryDate: "7/21",
    deliveryTime: "10:30 AM",
    rate: 3200,
    miles: 780,
    notes: ""
  },
  {
    id: "5652486",
    loadNumber: "5652486",
    broker: "Ryan Transportation Service",
    truck: "4827",
    driver: "Janice Sample",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "SO1",
    etaValue: "2:00",
    etaStatus: "good",
    currentCity: "Abbeville, GA",
    stopDate: "1/2",
    stopTime: "2:00 AM",
    pickupCity: "Brownsville, TX",
    pickupDate: "1/5",
    pickupTime: "9:00 AM",
    deliveryCity: "Leonia, NJ",
    deliveryDate: "1/8",
    deliveryTime: "11:00 AM",
    rate: 4100,
    miles: 1850,
    notes: ""
  },
  {
    id: "12043467",
    loadNumber: "12043467",
    broker: "Syfan",
    truck: "4291",
    driver: "Chloe Parker",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "SO1",
    etaValue: "3:00",
    etaStatus: "good",
    currentCity: "Albany, NY",
    stopDate: "1/8",
    stopTime: "9:40 AM",
    pickupCity: "Nashua, NH",
    pickupDate: "1/8",
    pickupTime: "5:30 AM",
    deliveryCity: "Warrendale, PA",
    deliveryDate: "1/8",
    deliveryTime: "8:35 PM",
    rate: 2800,
    miles: 620,
    notes: ""
  },
  {
    id: "2917596",
    loadNumber: "2917596",
    broker: "WEL Companies",
    truck: "2147",
    driver: "Jason Walker",
    driverPhone: "",
    statusLocation: "at",
    statusType: "PU",
    etaValue: "",
    etaStatus: "good",
    currentCity: "Frontenac, KS",
    stopDate: "1/6",
    stopTime: "1:00 PM",
    pickupCity: "Frontenac, KS",
    pickupDate: "1/6",
    pickupTime: "1:00 PM",
    deliveryCity: "Pottsville, PA",
    deliveryDate: "1/8",
    deliveryTime: "7:03 AM",
    rate: 3500,
    miles: 1220,
    notes: ""
  },
  {
    id: "903245",
    loadNumber: "903245",
    broker: "Nolan Transportation Group",
    truck: "2147",
    driver: "Jason Walker",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "11:50",
    etaStatus: "good",
    currentCity: "Princeton, IL",
    stopDate: "2/2",
    stopTime: "6:00 AM",
    pickupCity: "Lebanon, PA",
    pickupDate: "1/8",
    pickupTime: "1:00 PM",
    deliveryCity: "Princeton, IL",
    deliveryDate: "1/9",
    deliveryTime: "6:00 AM",
    rate: 2200,
    miles: 840,
    notes: ""
  },
  {
    id: "243004",
    loadNumber: "243004",
    broker: "MegaCorp",
    truck: "6719",
    driver: "Ray Carter",
    driverPhone: "",
    statusLocation: "at",
    statusType: "PU",
    etaValue: "",
    etaStatus: "good",
    currentCity: "Laredo, TX",
    stopDate: "1/6",
    stopTime: "8:00 AM",
    pickupCity: "Laredo, TX",
    pickupDate: "1/6",
    pickupTime: "8:00 AM",
    deliveryCity: "Grovetown, GA",
    deliveryDate: "1/8",
    deliveryTime: "8:00 AM",
    rate: 3800,
    miles: 1100,
    notes: ""
  },
  {
    id: "436575",
    loadNumber: "436575",
    broker: "ITS",
    truck: "1638",
    driver: "Valerie Foster",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "PU",
    etaValue: "0:30",
    etaStatus: "danger",
    currentCity: "Anaheim, CA",
    stopDate: "1/8",
    stopTime: "7:00 AM",
    pickupCity: "Anaheim, CA",
    pickupDate: "1/8",
    pickupTime: "7:00 AM",
    deliveryCity: "Jacksonville, FL",
    deliveryDate: "1/10",
    deliveryTime: "10:10 AM",
    rate: 4500,
    miles: 2400,
    notes: ""
  },
  {
    id: "28569",
    loadNumber: "28569",
    broker: "HMD Transport",
    truck: "3046",
    driver: "Frank Malcov",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "10:00",
    etaStatus: "danger",
    currentCity: "Columbia, MD",
    stopDate: "2/26",
    stopTime: "8am-4pm",
    pickupCity: "Parsons, TN",
    pickupDate: "1/7",
    pickupTime: "10am-3pm",
    deliveryCity: "Columbia, MD",
    deliveryDate: "1/8",
    deliveryTime: "8am-4pm",
    rate: 2900,
    miles: 850,
    notes: ""
  },
  {
    id: "4318460",
    loadNumber: "4318460",
    broker: "ITS",
    truck: "1638",
    driver: "Janice Sample",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "5:00",
    etaStatus: "danger",
    currentCity: "Avondale, AZ",
    stopDate: "2/26",
    stopTime: "2:00 PM",
    pickupCity: "Jacksonville, FL",
    pickupDate: "1/7",
    pickupTime: "2:30 AM",
    deliveryCity: "Avondale, AZ",
    deliveryDate: "1/8",
    deliveryTime: "3:45 PM",
    rate: 4200,
    miles: 2100,
    notes: ""
  },
  {
    id: "4365609",
    loadNumber: "4365609",
    broker: "ITS",
    truck: "7601",
    driver: "Sofia Martinez",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "20:01",
    etaStatus: "danger",
    currentCity: "Goleta, CA",
    stopDate: "2/24",
    stopTime: "11:00 PM",
    pickupCity: "Avondale, AZ",
    pickupDate: "1/7",
    pickupTime: "2:00 PM",
    deliveryCity: "Goleta, CA",
    deliveryDate: "1/9",
    deliveryTime: "3:25 AM",
    rate: 3100,
    miles: 680,
    notes: ""
  },
  {
    id: "743243",
    loadNumber: "743243",
    broker: "AM Trans",
    truck: "5470",
    driver: "Jill Richards",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "PU",
    etaValue: "",
    etaStatus: "none",
    currentCity: "Miami, FL",
    stopDate: "1/7",
    stopTime: "12:00 PM",
    pickupCity: "Miami, FL",
    pickupDate: "1/7",
    pickupTime: "12:00 PM",
    deliveryCity: "Eagan, MN",
    deliveryDate: "1/9",
    deliveryTime: "8:00 AM",
    rate: 3600,
    miles: 1750,
    notes: ""
  },
  {
    id: "7436482",
    loadNumber: "7436482",
    broker: "AM Trans",
    truck: "9258",
    driver: "Katie Jackson",
    driverPhone: "",
    statusLocation: "at",
    statusType: "PU",
    etaValue: "1:30",
    etaStatus: "danger",
    currentCity: "Miami, FL",
    stopDate: "2/26",
    stopTime: "2:00 AM",
    pickupCity: "Miami, FL",
    pickupDate: "1/7",
    pickupTime: "12:00 PM",
    deliveryCity: "Eagan, MN",
    deliveryDate: "1/9",
    deliveryTime: "8:00 AM",
    rate: 3600,
    miles: 1750,
    notes: ""
  },
  {
    id: "35128219",
    loadNumber: "35128219",
    broker: "TQL",
    truck: "9962",
    driver: "Lewis Duran",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "6:00",
    etaStatus: "danger",
    currentCity: "Cedar Park, TX",
    stopDate: "3/1",
    stopTime: "8am-3pm",
    pickupCity: "Barnegat, NJ",
    pickupDate: "1/7",
    pickupTime: "8am-3pm",
    deliveryCity: "Cedar Park, TX",
    deliveryDate: "1/9",
    deliveryTime: "8am-3pm",
    rate: 4800,
    miles: 1800,
    notes: ""
  },
  {
    id: "4322435",
    loadNumber: "4322435",
    broker: "ITS",
    truck: "1394",
    driver: "John Doe",
    driverPhone: "",
    statusLocation: "at",
    statusType: "DEL",
    etaValue: "30:00",
    etaStatus: "danger",
    currentCity: "Avondale, AZ",
    stopDate: "3/1",
    stopTime: "1:00 AM",
    pickupCity: "Jacksonville, FL",
    pickupDate: "1/8",
    pickupTime: "2:30 AM",
    deliveryCity: "Avondale, AZ",
    deliveryDate: "1/10",
    deliveryTime: "1:00 AM",
    rate: 4300,
    miles: 2100,
    notes: ""
  },
  {
    id: "1712567",
    loadNumber: "1712567",
    broker: "Magellan",
    truck: "4827",
    driver: "Janice Sample",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "2:00",
    etaStatus: "danger",
    currentCity: "Mount Juliet, TN",
    stopDate: "3/1",
    stopTime: "10:00 PM",
    pickupCity: "Ocala, FL",
    pickupDate: "8/30",
    pickupTime: "9:00 AM",
    deliveryCity: "Mount Juliet, TN",
    deliveryDate: "8/31",
    deliveryTime: "10:00 PM",
    rate: 1800,
    miles: 650,
    notes: ""
  },
  {
    id: "7286076f",
    loadNumber: "7286076f",
    broker: "Arrive Logistics",
    truck: "1394",
    driver: "John Doe",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "2:00",
    etaStatus: "danger",
    currentCity: "Fort Smith, AR",
    stopDate: "3/1",
    stopTime: "10:30 AM",
    pickupCity: "Brewton, AL",
    pickupDate: "7/19",
    pickupTime: "8:00 PM",
    deliveryCity: "Fort Smith, AR",
    deliveryDate: "7/21",
    deliveryTime: "10:30 AM",
    rate: 3200,
    miles: 780,
    notes: ""
  },
  {
    id: "1200851",
    loadNumber: "1200851",
    broker: "Syfan Logistics, Inc.",
    truck: "1441",
    driver: "Janice Sample",
    driverPhone: "",
    statusLocation: "enroute",
    statusType: "DEL",
    etaValue: "",
    etaStatus: "none",
    currentCity: "Nashua, NH",
    stopDate: "1/8",
    stopTime: "7:05 PM",
    pickupCity: "",
    pickupDate: "",
    pickupTime: "",
    deliveryCity: "",
    deliveryDate: "",
    deliveryTime: "",
    rate: null,
    miles: null,
    notes: ""
  }
];

// ===== State =====
let loads = [];
let sortColumn = null;
let sortDirection = 'asc';
let editingId = null;
let deletingId = null;

// ===== Truck Color Map =====
const truckColors = {};
const colorClasses = ['green', 'red', 'blue', 'purple', 'orange'];
let colorIndex = 0;

function getTruckColor(truck) {
  if (!truckColors[truck]) {
    truckColors[truck] = colorClasses[colorIndex % colorClasses.length];
    colorIndex++;
  }
  return truckColors[truck];
}

// ===== Init =====
function init() {
  const stored = localStorage.getItem('dispatchLoads');
  loads = stored ? JSON.parse(stored) : [...defaultLoads];
  renderAll();
  setupEventListeners();
  populateFilters();
}

function saveData() {
  localStorage.setItem('dispatchLoads', JSON.stringify(loads));
}

function renderAll() {
  renderDashboard();
  renderTable();
  renderCards();
  updateRowCount();
}

// ===== Dashboard =====
function renderDashboard() {
  const filtered = getFilteredLoads();
  const total = filtered.length;
  const transit = filtered.filter(l => l.statusLocation === 'enroute').length;
  const atStop = filtered.filter(l => l.statusLocation === 'at').length;
  const delayed = filtered.filter(l => l.etaStatus === 'danger').length;
  const deliveries = filtered.filter(l => l.statusType === 'DEL').length;
  const pickups = filtered.filter(l => l.statusType === 'PU').length;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statTransit').textContent = transit;
  document.getElementById('statAtStop').textContent = atStop;
  document.getElementById('statDelayed').textContent = delayed;
  document.getElementById('statDeliveries').textContent = deliveries;
  document.getElementById('statPickups').textContent = pickups;
}

// ===== Filtering =====
function getFilteredLoads() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const driver = document.getElementById('driverFilter').value;
  const broker = document.getElementById('brokerFilter').value;
  const status = document.getElementById('statusFilter').value;
  const condition = document.getElementById('conditionFilter').value;

  return loads.filter(l => {
    if (search) {
      const haystack = [
        l.loadNumber, l.broker, l.truck, l.driver,
        l.currentCity, l.pickupCity, l.deliveryCity, l.notes
      ].join(' ').toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (driver && l.driver !== driver) return false;
    if (broker && l.broker !== broker) return false;
    if (status && l.statusType !== status) return false;
    if (condition && l.etaStatus !== condition) return false;
    return true;
  });
}

function getSortedLoads() {
  const filtered = getFilteredLoads();
  if (!sortColumn) return filtered;

  return filtered.sort((a, b) => {
    let valA = a[sortColumn] || '';
    let valB = b[sortColumn] || '';

    if (sortColumn === 'rate' || sortColumn === 'miles') {
      valA = Number(valA) || 0;
      valB = Number(valB) || 0;
    } else {
      valA = String(valA).toLowerCase();
      valB = String(valB).toLowerCase();
    }

    if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
    if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });
}

function populateFilters() {
  const drivers = [...new Set(loads.map(l => l.driver))].sort();
  const brokers = [...new Set(loads.map(l => l.broker))].sort();

  const driverFilter = document.getElementById('driverFilter');
  const brokerFilter = document.getElementById('brokerFilter');

  // Preserve current values
  const currentDriver = driverFilter.value;
  const currentBroker = brokerFilter.value;

  driverFilter.innerHTML = '<option value="">All Drivers</option>' +
    drivers.map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');

  brokerFilter.innerHTML = '<option value="">All Brokers</option>' +
    brokers.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');

  driverFilter.value = currentDriver;
  brokerFilter.value = currentBroker;
}

// ===== Table Rendering =====
function renderTable() {
  const tbody = document.getElementById('tableBody');
  const sorted = getSortedLoads();

  if (sorted.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="18">
          <div class="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="1" y="3" width="15" height="13" rx="2"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <h3>No loads found</h3>
            <p>Try adjusting your filters or add a new load.</p>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = sorted.map(load => {
    const statusClass = `${load.statusLocation}-${load.statusType.toLowerCase()}`;
    const statusLabel = `${load.statusLocation === 'at' ? '●' : '→'} ${load.statusType}`;

    return `
      <tr data-id="${load.id}">
        <td><span class="load-number">${escapeHtml(load.loadNumber)}</span></td>
        <td>${escapeHtml(load.broker)}</td>
        <td><span class="truck-num ${getTruckColor(load.truck)}">${escapeHtml(load.truck)}</span></td>
        <td>
          <div class="driver-name">${escapeHtml(load.driver)}</div>
        </td>
        <td><span class="driver-phone">${escapeHtml(load.driverPhone || '—')}</span></td>
        <td><span class="status-badge ${statusClass}"><span class="status-icon"></span>${statusLabel}</span></td>
        <td>${load.etaValue ? `<span class="eta-cell ${load.etaStatus}">${escapeHtml(load.etaValue)}</span>` : '<span class="eta-cell none">—</span>'}</td>
        <td><strong>${escapeHtml(load.currentCity)}</strong></td>
        <td>${escapeHtml(load.stopDate)}</td>
        <td>${escapeHtml(load.stopTime)}</td>
        <td>
          <div class="lane-info">
            <div class="city">${escapeHtml(load.pickupCity || '—')}</div>
          </div>
        </td>
        <td>
          <div class="lane-info">
            <div class="datetime">${escapeHtml(load.pickupDate)}${load.pickupTime ? ' ' + escapeHtml(load.pickupTime) : ''}</div>
          </div>
        </td>
        <td>
          <div class="lane-info">
            <div class="city">${escapeHtml(load.deliveryCity || '—')}</div>
          </div>
        </td>
        <td>
          <div class="lane-info">
            <div class="datetime">${escapeHtml(load.deliveryDate)}${load.deliveryTime ? ' ' + escapeHtml(load.deliveryTime) : ''}</div>
          </div>
        </td>
        <td>${load.rate ? `<span class="rate">$${Number(load.rate).toLocaleString()}</span>` : '—'}</td>
        <td>${load.miles ? `<span class="miles">${Number(load.miles).toLocaleString()} mi</span>` : '—'}</td>
        <td><span class="notes-cell" title="${escapeHtml(load.notes)}">${escapeHtml(load.notes) || '—'}</span></td>
        <td>
          <div class="row-actions">
            <button class="btn-icon edit" onclick="openEditModal('${load.id}')" title="Edit">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button class="btn-icon delete" onclick="openDeleteModal('${load.id}')" title="Delete">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ===== Card Rendering (Mobile) =====
function renderCards() {
  const container = document.getElementById('cardsSection');
  const sorted = getSortedLoads();

  if (sorted.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="1" y="3" width="15" height="13" rx="2"/>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
          <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
        </svg>
        <h3>No loads found</h3>
        <p>Try adjusting your filters or add a new load.</p>
      </div>`;
    return;
  }

  container.innerHTML = sorted.map(load => {
    const statusClass = `${load.statusLocation}-${load.statusType.toLowerCase()}`;
    const statusLabel = `${load.statusLocation === 'at' ? '●' : '→'} ${load.statusType}`;
    const cardClass = load.etaStatus === 'danger' ? 'delayed' : load.etaStatus === 'good' ? 'on-time' : '';

    return `
      <div class="load-card ${cardClass}" data-id="${load.id}">
        <div class="card-header">
          <span class="card-load-num">#${escapeHtml(load.loadNumber)}</span>
          <div class="card-status">
            ${load.etaValue ? `<span class="eta-cell ${load.etaStatus}">${escapeHtml(load.etaValue)}</span>` : ''}
            <span class="status-badge ${statusClass}"><span class="status-icon"></span>${statusLabel}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-field">
            <label>Driver</label>
            <span>${escapeHtml(load.driver)}</span>
          </div>
          <div class="card-field">
            <label>Truck</label>
            <span class="truck-num ${getTruckColor(load.truck)}">${escapeHtml(load.truck)}</span>
          </div>
          <div class="card-field">
            <label>Broker</label>
            <span>${escapeHtml(load.broker)}</span>
          </div>
          <div class="card-field">
            <label>Current Stop</label>
            <span>${escapeHtml(load.currentCity)}</span>
          </div>
          <div class="card-field">
            <label>Date/Time</label>
            <span>${escapeHtml(load.stopDate)} ${escapeHtml(load.stopTime)}</span>
          </div>
          ${load.rate ? `<div class="card-field"><label>Rate</label><span class="rate">$${Number(load.rate).toLocaleString()}</span></div>` : ''}
        </div>
        ${load.pickupCity || load.deliveryCity ? `
        <div class="card-lane">
          <span>${escapeHtml(load.pickupCity || '?')}</span>
          <span class="arrow">→</span>
          <span>${escapeHtml(load.deliveryCity || '?')}</span>
        </div>` : ''}
        <div class="card-actions">
          <button class="btn btn-sm btn-outline" onclick="openEditModal('${load.id}')" style="color:var(--primary);border-color:var(--primary);">Edit</button>
          <button class="btn btn-sm btn-outline" onclick="openDeleteModal('${load.id}')" style="color:var(--danger);border-color:var(--danger);">Delete</button>
        </div>
      </div>`;
  }).join('');
}

function updateRowCount() {
  const count = getFilteredLoads().length;
  document.getElementById('rowCount').textContent = `${count} load${count !== 1 ? 's' : ''}`;
}

// ===== Sorting =====
function handleSort(column) {
  if (sortColumn === column) {
    sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    sortColumn = column;
    sortDirection = 'asc';
  }

  // Update header classes
  document.querySelectorAll('th.sortable').forEach(th => {
    th.classList.remove('asc', 'desc');
    if (th.dataset.sort === sortColumn) {
      th.classList.add(sortDirection);
    }
  });

  renderTable();
  renderCards();
}

// ===== Modal =====
function openAddModal() {
  editingId = null;
  document.getElementById('modalTitle').textContent = 'Add New Load';
  document.getElementById('modalSave').textContent = 'Add Load';
  document.getElementById('loadForm').reset();
  document.getElementById('modalOverlay').classList.add('active');
}

function openEditModal(id) {
  editingId = id;
  const load = loads.find(l => l.id === id);
  if (!load) return;

  document.getElementById('modalTitle').textContent = `Edit Load #${load.loadNumber}`;
  document.getElementById('modalSave').textContent = 'Save Changes';

  document.getElementById('fLoadNumber').value = load.loadNumber;
  document.getElementById('fBroker').value = load.broker;
  document.getElementById('fTruck').value = load.truck;
  document.getElementById('fDriver').value = load.driver;
  document.getElementById('fDriverPhone').value = load.driverPhone || '';
  document.getElementById('fRate').value = load.rate || '';
  document.getElementById('fMiles').value = load.miles || '';
  document.getElementById('fStatusLoc').value = load.statusLocation;
  document.getElementById('fStatusType').value = load.statusType;
  document.getElementById('fEtaValue').value = load.etaValue || '';
  document.getElementById('fEtaStatus').value = load.etaStatus;
  document.getElementById('fCurrentCity').value = load.currentCity;
  document.getElementById('fStopDate').value = load.stopDate;
  document.getElementById('fStopTime').value = load.stopTime;
  document.getElementById('fPickupCity').value = load.pickupCity;
  document.getElementById('fPickupDate').value = load.pickupDate;
  document.getElementById('fPickupTime').value = load.pickupTime;
  document.getElementById('fDeliveryCity').value = load.deliveryCity;
  document.getElementById('fDeliveryDate').value = load.deliveryDate;
  document.getElementById('fDeliveryTime').value = load.deliveryTime;
  document.getElementById('fNotes').value = load.notes;

  document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  editingId = null;
}

function handleFormSubmit(e) {
  e.preventDefault();

  const data = {
    loadNumber: document.getElementById('fLoadNumber').value.trim(),
    broker: document.getElementById('fBroker').value.trim(),
    truck: document.getElementById('fTruck').value.trim(),
    driver: document.getElementById('fDriver').value.trim(),
    driverPhone: document.getElementById('fDriverPhone').value.trim(),
    rate: document.getElementById('fRate').value ? Number(document.getElementById('fRate').value) : null,
    miles: document.getElementById('fMiles').value ? Number(document.getElementById('fMiles').value) : null,
    statusLocation: document.getElementById('fStatusLoc').value,
    statusType: document.getElementById('fStatusType').value,
    etaValue: document.getElementById('fEtaValue').value.trim(),
    etaStatus: document.getElementById('fEtaStatus').value,
    currentCity: document.getElementById('fCurrentCity').value.trim(),
    stopDate: document.getElementById('fStopDate').value.trim(),
    stopTime: document.getElementById('fStopTime').value.trim(),
    pickupCity: document.getElementById('fPickupCity').value.trim(),
    pickupDate: document.getElementById('fPickupDate').value.trim(),
    pickupTime: document.getElementById('fPickupTime').value.trim(),
    deliveryCity: document.getElementById('fDeliveryCity').value.trim(),
    deliveryDate: document.getElementById('fDeliveryDate').value.trim(),
    deliveryTime: document.getElementById('fDeliveryTime').value.trim(),
    notes: document.getElementById('fNotes').value.trim()
  };

  if (editingId) {
    const idx = loads.findIndex(l => l.id === editingId);
    if (idx !== -1) {
      loads[idx] = { ...loads[idx], ...data };
      showToast('Load updated successfully', 'success');
    }
  } else {
    data.id = 'load_' + Date.now();
    loads.push(data);
    showToast('Load added successfully', 'success');
  }

  saveData();
  renderAll();
  populateFilters();
  closeModal();
}

// ===== Delete =====
function openDeleteModal(id) {
  deletingId = id;
  const load = loads.find(l => l.id === id);
  document.getElementById('deleteLoadNum').textContent = load ? load.loadNumber : id;
  document.getElementById('deleteOverlay').classList.add('active');
}

function closeDeleteModal() {
  document.getElementById('deleteOverlay').classList.remove('active');
  deletingId = null;
}

function confirmDelete() {
  if (!deletingId) return;
  loads = loads.filter(l => l.id !== deletingId);
  saveData();
  renderAll();
  populateFilters();
  closeDeleteModal();
  showToast('Load deleted', 'info');
}

// ===== Export CSV =====
function exportCSV() {
  const headers = [
    'Load #', 'Broker', 'Truck', 'Driver', 'Phone', 'Status Location', 'Status Type',
    'ETA/Wait', 'Condition', 'Current City', 'Stop Date', 'Stop Time',
    'Pickup City', 'Pickup Date', 'Pickup Time',
    'Delivery City', 'Delivery Date', 'Delivery Time',
    'Rate', 'Miles', 'Notes'
  ];

  const data = getSortedLoads();
  const rows = data.map(l => [
    l.loadNumber, l.broker, l.truck, l.driver, l.driverPhone,
    l.statusLocation === 'at' ? 'At Stop' : 'En Route', l.statusType,
    l.etaValue, l.etaStatus, l.currentCity, l.stopDate, l.stopTime,
    l.pickupCity, l.pickupDate, l.pickupTime,
    l.deliveryCity, l.deliveryDate, l.deliveryTime,
    l.rate || '', l.miles || '', l.notes
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dispatch_board_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV exported successfully', 'success');
}

// ===== Toast =====
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success' ? '<polyline points="20 6 9 17 4 12"/>' :
      type === 'error' ? '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>' :
      '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'}
    </svg>
    ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ===== Utility =====
function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== Event Listeners =====
function setupEventListeners() {
  // Buttons
  document.getElementById('addLoadBtn').addEventListener('click', openAddModal);
  document.getElementById('exportBtn').addEventListener('click', exportCSV);
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('loadForm').addEventListener('submit', handleFormSubmit);

  // Delete modal
  document.getElementById('deleteClose').addEventListener('click', closeDeleteModal);
  document.getElementById('deleteCancelBtn').addEventListener('click', closeDeleteModal);
  document.getElementById('deleteConfirmBtn').addEventListener('click', confirmDelete);

  // Overlay click to close
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.getElementById('deleteOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDeleteModal();
  });

  // Escape to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeDeleteModal();
    }
  });

  // Filters
  document.getElementById('searchInput').addEventListener('input', debounce(() => {
    renderAll();
  }, 300));

  ['driverFilter', 'brokerFilter', 'statusFilter', 'conditionFilter'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => renderAll());
  });

  // Column sorting
  document.querySelectorAll('th.sortable').forEach(th => {
    th.addEventListener('click', () => handleSort(th.dataset.sort));
  });
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ===== Start =====
document.addEventListener('DOMContentLoaded', init);
