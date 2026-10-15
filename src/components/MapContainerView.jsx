import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
export const MapContainerView = ({ complaints, height = '360px', }) => {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markersGroupRef = useRef(null);
    useEffect(() => {
        if (!mapContainerRef.current)
            return;
        if (!mapInstanceRef.current) {
            const initialLat = complaints[0]?.location?.latitude || 37.7749;
            const initialLng = complaints[0]?.location?.longitude || -122.4194;
            const map = L.map(mapContainerRef.current).setView([initialLat, initialLng], 12);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
                maxZoom: 19,
            }).addTo(map);
            const markersGroup = L.layerGroup().addTo(map);
            mapInstanceRef.current = map;
            markersGroupRef.current = markersGroup;
        }
        if (markersGroupRef.current) {
            markersGroupRef.current.clearLayers();
            const bounds = L.latLngBounds([]);
            complaints.forEach((c) => {
                if (c.location && c.location.latitude && c.location.longitude) {
                    const latLng = L.latLng(c.location.latitude, c.location.longitude);
                    bounds.extend(latLng);
                    const popupContent = `
            <div style="font-family: sans-serif; padding: 4px; max-width: 200px;">
              <span style="font-size: 10px; font-weight: bold; text-transform: uppercase; color: #2563eb; background: #eff6ff; padding: 2px 6px; border-radius: 4px;">
                ${c.category}
              </span>
              <h4 style="font-size: 13px; font-weight: bold; margin: 6px 0 4px; color: #0f172a;">
                ${c.title}
              </h4>
              <p style="font-size: 11px; color: #64748b; margin-bottom: 6px;">
                ${c.location.address}, ${c.location.city}
              </p>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
                <span style="font-size: 11px; font-weight: 600; color: #0284c7;">
                  Status: ${c.status}
                </span>
                <a href="/complaint/${c._id}" style="font-size: 11px; font-weight: bold; color: #2563eb; text-decoration: none;">
                  View &rarr;
                </a>
              </div>
            </div>
          `;
                    const marker = L.marker([c.location.latitude, c.location.longitude]).bindPopup(popupContent);
                    markersGroupRef.current?.addLayer(marker);
                }
            });
            if (complaints.length > 0 && bounds.isValid() && mapInstanceRef.current) {
                mapInstanceRef.current.fitBounds(bounds, { padding: [30, 30], maxZoom: 14 });
            }
        }
    }, [complaints]);
    return (<div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm z-0" style={{ height }}>
      <div ref={mapContainerRef} className="w-full h-full"/>
    </div>);
};
