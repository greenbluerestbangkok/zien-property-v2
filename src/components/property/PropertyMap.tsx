'use client';

import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';

interface PropertyMapProps {
    latitude?: number | null;
    longitude?: number | null;
    address: string;
    propertyTitle: string;
}

export function PropertyMap({ latitude, longitude, address, propertyTitle }: PropertyMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<google.maps.Map | null>(null);

    useEffect(() => {
        // Check if coordinates are available
        if (!latitude || !longitude) return;

        // Load Google Maps script
        const loadGoogleMaps = () => {
            // Check if script is already loaded
            if (window.google && window.google.maps) {
                initMap();
                return;
            }

            // Check if Google Maps API key is available
            const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
            if (!apiKey) {
                console.warn('Google Maps API key not found');
                return;
            }

            // Load script
            const script = document.createElement('script');
            script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
            script.async = true;
            script.defer = true;
            script.onload = initMap;
            document.head.appendChild(script);
        };

        const initMap = () => {
            if (!mapRef.current || !latitude || !longitude) return;

            const position = { lat: latitude, lng: longitude };

            // Create map
            const map = new google.maps.Map(mapRef.current, {
                center: position,
                zoom: 15,
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: true,
                zoomControl: true,
                styles: [
                    {
                        featureType: 'poi',
                        elementType: 'labels',
                        stylers: [{ visibility: 'on' }]
                    }
                ]
            });

            // Add marker
            const marker = new google.maps.Marker({
                position: position,
                map: map,
                title: propertyTitle,
                animation: google.maps.Animation.DROP,
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 12,
                    fillColor: '#11224E',
                    fillOpacity: 1,
                    strokeColor: '#FFFFFF',
                    strokeWeight: 3,
                }
            });

            // Add info window
            const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div style="padding: 8px; max-width: 200px;">
                        <h3 style="margin: 0 0 4px 0; font-weight: bold; color: #11224E;">${propertyTitle}</h3>
                        <p style="margin: 0; font-size: 14px; color: #666;">${address}</p>
                    </div>
                `
            });

            marker.addListener('click', () => {
                infoWindow.open(map, marker);
            });

            mapInstanceRef.current = map;
        };

        loadGoogleMaps();

        // Cleanup
        return () => {
            if (mapInstanceRef.current) {
                // Clear map
                mapInstanceRef.current = null;
            }
        };
    }, [latitude, longitude, address, propertyTitle]);

    // If no coordinates, show placeholder
    if (!latitude || !longitude) {
        return (
            <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center">
                <div className="text-center text-gray-500">
                    <MapPin className="h-8 w-8 mx-auto mb-2" />
                    <p>แผนที่ Google Maps</p>
                    <p className="text-sm mt-1">(ต้องการพิกัดเพื่อแสดงแผนที่)</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative">
            <div
                ref={mapRef}
                className="aspect-video rounded-xl overflow-hidden shadow-md"
                style={{ minHeight: '400px' }}
            />
            <div className="absolute bottom-4 right-4 bg-white px-3 py-2 rounded-lg shadow-md text-sm">
                <a
                    href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#11224E] hover:text-[#F87B1B] transition-colors"
                >
                    <MapPin className="h-4 w-4" />
                    <span>เปิดใน Google Maps</span>
                </a>
            </div>
        </div>
    );
}

// Declare Google Maps types for TypeScript
declare global {
    interface Window {
        google: typeof google;
    }
}
