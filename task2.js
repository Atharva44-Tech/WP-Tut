function getLocationDetails() {
    const locationInfo = document.getElementById('locationInfo');
    
    if (!navigator.geolocation) {
        alert('Location Services Disabled');
        locationInfo.style.display = 'block';
        locationInfo.className = 'error';
        locationInfo.innerHTML = '<strong>Error:</strong> Location Services Disabled - Your browser does not support geolocation.';
        return;
    }
    
    locationInfo.style.display = 'block';
    locationInfo.className = '';
    locationInfo.innerHTML = '<strong>Retrieving your location...</strong>';
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const altitude = position.coords.altitude;
            const accuracy = position.coords.accuracy;
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            
            let alertMessage = `Location Details:\n\n`;
            alertMessage += `Accuracy: ${accuracy.toFixed(2)} meters\n`;
            
            if (altitude !== null) {
                alertMessage += `Altitude: ${altitude.toFixed(2)} meters`;
            } else {
                alertMessage += `Altitude: Not available`;
            }
            
            alert(alertMessage);
            
           locationInfo.style.display = 'block';
            locationInfo.className = '';
            locationInfo.innerHTML = `
                <strong> Location Retrieved Successfully!</strong><br><br>
                <strong>Latitude:</strong> ${latitude.toFixed(6)}°<br>
                <strong>Longitude:</strong> ${longitude.toFixed(6)}°<br>
                <strong>Accuracy:</strong> ${accuracy.toFixed(2)} meters<br>
                <strong>Altitude:</strong> ${altitude !== null ? altitude.toFixed(2) + ' meters' : 'Not available'}<br>
                <strong>Altitude Accuracy:</strong> ${position.coords.altitudeAccuracy !== null ? position.coords.altitudeAccuracy.toFixed(2) + ' meters' : 'Not available'}<br>
                <strong>Timestamp:</strong> ${new Date(position.timestamp).toLocaleString()}
            `;
        },
        function(error) {
            let errorMessage = 'Error: ';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage += 'User denied the request for Geolocation.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage += 'Location information is unavailable.';
                    break;
                case error.TIMEOUT:
                    errorMessage += 'The request to get user location timed out.';
                    break;
                default:
                    errorMessage += 'An unknown error occurred.';
            }
            
            alert('Location Services Disabled');
            locationInfo.style.display = 'block';
            locationInfo.className = 'error';
            locationInfo.innerHTML = `<strong>${errorMessage}</strong>`;
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}