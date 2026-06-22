import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MapView = ({ cafes, selectedCafe, userCoords }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef(null);
  const userMarkerRef = useRef(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Standard center is San Francisco if no coordinates are loaded yet
    const defaultLat = 37.7749;
    const defaultLng = -122.4194;
    const initialLat = userCoords?.latitude || defaultLat;
    const initialLng = userCoords?.longitude || defaultLng;

    // Create Map Instance if it doesn't exist
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current, {
        zoomControl: false // Disable default zoom control to place custom top-right
      }).setView([initialLat, initialLng], 13);

      // Add zoom control to top right
      L.control.zoom({ position: 'topright' }).addTo(mapInstanceRef.current);

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current);

      // Create Layer Group for markers
      markersGroupRef.current = L.layerGroup().addTo(mapInstanceRef.current);
    }

    return () => {
      // Cleanup map instance on unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Map center when userCoords or selectedCafe changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    if (selectedCafe) {
      mapInstanceRef.current.setView([selectedCafe.latitude, selectedCafe.longitude], 15, {
        animate: true,
        duration: 1.2
      });
    } else if (userCoords) {
      mapInstanceRef.current.setView([userCoords.latitude, userCoords.longitude], 13, {
        animate: true,
        duration: 1.0
      });
    }
  }, [selectedCafe, userCoords]);

  // Update markers when cafes list or selectedCafe changes
  useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;

    // Clear previous markers
    markersGroupRef.current.clearLayers();

    // Custom Icon Definitions
    const coffeeIcon = L.divIcon({
      html: `<div class="w-8 h-8 rounded-full bg-coffee-700 text-white flex items-center justify-center border-2 border-white shadow-md hover:scale-110 hover:bg-coffee-600 transition-all duration-200"><span class="text-sm">☕</span></div>`,
      className: 'custom-marker-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -16]
    });

    const activeCoffeeIcon = L.divIcon({
      html: `<div class="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center border-2 border-white shadow-xl scale-110 animate-bounce"><span class="text-sm">☕</span></div>`,
      className: 'custom-marker-icon-active',
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20]
    });

    // Populate markers
    cafes.forEach((cafe) => {
      const isActive = selectedCafe && selectedCafe._id === cafe._id;
      const marker = L.marker([cafe.latitude, cafe.longitude], {
        icon: isActive ? activeCoffeeIcon : coffeeIcon
      });

      // Bind custom themed HTML popup
      const popupHtml = `
        <div class="p-3 w-56 flex flex-col gap-1.5 font-sans leading-tight bg-white dark:bg-dark-600 rounded-xl">
          <div class="font-bold text-sm text-coffee-950 dark:text-white line-clamp-1">${cafe.name}</div>
          <div class="text-[11px] text-dark-100 dark:text-coffee-300 line-clamp-1">${cafe.address}</div>
          <div class="flex justify-between items-center mt-1 pt-1.5 border-t border-coffee-100 dark:border-dark-400">
            <span class="text-xs font-bold text-amber-500">★ ${cafe.rating.toFixed(1)}</span>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              cafe.openNow ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
            }">${cafe.openNow ? 'Open' : 'Closed'}</span>
          </div>
          <a href="/cafes/${cafe._id}" class="mt-2 text-center text-[10px] font-bold text-white bg-coffee-700 dark:bg-coffee-600 py-1.5 rounded-lg hover:bg-coffee-600 transition-colors w-full block">View Details</a>
        </div>
      `;

      marker.bindPopup(popupHtml);
      markersGroupRef.current.addLayer(marker);

      // Programmatically open popup if this is the selected cafe
      if (isActive) {
        marker.openPopup();
      }
    });
  }, [cafes, selectedCafe]);

  // Update user marker
  useEffect(() => {
    if (!mapInstanceRef.current || !userCoords) return;

    const userIcon = L.divIcon({
      html: `<div class="relative w-6 h-6 flex items-center justify-center">
               <div class="absolute w-5 h-5 bg-blue-500 rounded-full border-2 border-white shadow-md z-20"></div>
               <div class="absolute w-6 h-6 bg-blue-400 rounded-full animate-ping opacity-60 z-10"></div>
             </div>`,
      className: 'custom-user-icon',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([userCoords.latitude, userCoords.longitude]);
    } else {
      userMarkerRef.current = L.marker([userCoords.latitude, userCoords.longitude], {
        icon: userIcon
      })
        .addTo(mapInstanceRef.current)
        .bindPopup('<div class="p-2 text-xs font-bold text-blue-600 font-sans">You are here</div>');
    }
  }, [userCoords]);

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/20 dark:border-white/5 shadow-inner">
      <div ref={mapContainerRef} className="w-full h-full z-0" />
      {/* Floating indicator */}
      {!userCoords && (
        <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-dark-500/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 dark:border-white/5 shadow-md text-[10px] font-semibold text-coffee-700 dark:text-coffee-300 z-10 animate-pulse">
          🔍 Detecting your location...
        </div>
      )}
    </div>
  );
};

export default MapView;
