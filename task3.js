let map;
let marker;
let currentPosition = null;

function loadMap() {
    const statusDiv = document.getElementById('status');
    const mapDiv = document.getElementById('map');
    const loadBtn = document.querySelector('.load-map-btn');
    
    if (!navigator.geolocation) {
        statusDiv.className = 'error';
        statusDiv.style.display = 'block';
        statusDiv.textContent = 'Location Services Disabled - Cannot load map';
        return;
    }
    
    loadBtn.disabled = true;
    loadBtn.textContent = 'Loading...';
    statusDiv.className = 'loading';
    statusDiv.style.display = 'block';
    statusDiv.textContent = 'Retrieving your location...';
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            currentPosition = position;
            
            statusDiv.className = 'success';
            statusDiv.textContent = 'Location retrieved! Initializing map...';
            
            mapDiv.classList.add('visible');
            
            setTimeout(() => {
                initMap();
                loadBtn.disabled = false;
                loadBtn.textContent = 'Reload Map';
                
                setTimeout(() => {
                    statusDiv.style.display = 'none';
                }, 2000);
            }, 100);
        },
        function(error) {
            let errorMessage = '';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Location permission denied. Please enable location access.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Location information is unavailable.';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Location request timed out.';
                    break;
                default:
                    errorMessage = 'An unknown error occurred.';
            }
            
            statusDiv.className = 'error';
            statusDiv.textContent = errorMessage;
            
            loadBtn.disabled = false;
            loadBtn.textContent = 'Try Again';
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

function initMap() {
    if (!currentPosition) {
        console.error('No position available');
        return;
    }
    
    const lat = currentPosition.coords.latitude;
    const lng = currentPosition.coords.longitude;
    
    if (map) {
        map.remove();
    }
    
    map = L.map('map').setView([lat, lng], 18);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    marker = L.marker([lat, lng]).addTo(map);
    
    const popupContent = `
        <div style="text-align: center; padding: 5px;">
            <strong>Welcome to my current coordinates!</strong><br>
            <small>Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}</small>
        </div>
    `;
    
    marker.bindPopup(popupContent).openPopup();
    
    setTimeout(() => {
        map.invalidateSize();
    }, 100);
}