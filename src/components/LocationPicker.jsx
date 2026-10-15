import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, Compass } from 'lucide-react';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});
export const LocationPicker = ({ latitude, longitude, onChangeLocation, }) => {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markerRef = useRef(null);
    useEffect(() => {
        if (!mapContainerRef.current)
            return;
        if (!mapInstanceRef.current) {
            const map = L.map(mapContainerRef.current).setView([latitude, longitude], 14);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19,
            }).addTo(map);
            const marker = L.marker([latitude, longitude], { draggable: true }).addTo(map);
            marker.on('dragend', () => {
                const position = marker.getLatLng();
                onChangeLocation(position.lat, position.lng);
            });
            map.on('click', (e) => {
                const { lat, lng } = e.latlng;
                marker.setLatLng([lat, lng]);
                onChangeLocation(lat, lng);
            });
            mapInstanceRef.current = map;
            markerRef.current = marker;
        }
        else {
            if (markerRef.current) {
                markerRef.current.setLatLng([latitude, longitude]);
            }
            mapInstanceRef.current.setView([latitude, longitude], mapInstanceRef.current.getZoom());
        }
        return () => {
            // Keep map alive or clean up on unmount
        };
    }, [latitude, longitude]);
    const handleGetCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                onChangeLocation(lat, lng, 'Current GPS Location');
                if (mapInstanceRef.current && markerRef.current) {
                    markerRef.current.setLatLng([lat, lng]);
                    mapInstanceRef.current.setView([lat, lng], 15);
                }
            }, (error) => {
                alert('Unable to retrieve location. Please grant location permissions or select location manually on the map.');
            });
        }
        else {
            alert('Geolocation is not supported by your browser.');
        }
    };
    return (<div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-blue-600"/>
          Interactive Location Picker (Click or drag pin)
        </label>
        <button type="button" onClick={handleGetCurrentLocation} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 hover:underline">
          <Navigation className="w-3.5 h-3.5"/>
          Use GPS Location
        </button>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 shadow-sm h-[260px] z-0">
        <div ref={mapContainerRef} className="w-full h-full"/>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700/60">
        <span className="flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-blue-500"/>
          Selected Coordinates:
        </span>
        <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
          Lat: {latitude.toFixed(4)}, Lng: {longitude.toFixed(4)}
        </span>
      </div>
    </div>);
};
