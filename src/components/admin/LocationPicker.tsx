"use client";

import { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LocationPickerProps {
    address: string;
    latitude: string;
    longitude: string;
    onAddressChange: (address: string) => void;
    onCoordinatesChange: (lat: number, lng: number) => void;
}

export function LocationPicker({
    address,
    latitude,
    longitude,
    onAddressChange,
    onCoordinatesChange,
}: LocationPickerProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [marker, setMarker] = useState<google.maps.Marker | null>(null);
    const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Default center (Bangkok)
    const defaultCenter = { lat: 13.7563, lng: 100.5018 };

    useEffect(() => {
        const initMap = async () => {
            const loader = new Loader({
                apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
                version: "weekly",
                libraries: ["places"],
            });

            try {
                // @ts-ignore - Loader has load() method
                await loader.load();

                if (!mapRef.current) return;

                // Create map
                const center = latitude && longitude
                    ? { lat: parseFloat(latitude), lng: parseFloat(longitude) }
                    : defaultCenter;

                const mapInstance = new google.maps.Map(mapRef.current, {
                    center,
                    zoom: 15,
                    mapTypeControl: false,
                    streetViewControl: false,
                    fullscreenControl: false,
                });

                setMap(mapInstance);

                // Create marker
                const markerInstance = new google.maps.Marker({
                    map: mapInstance,
                    position: center,
                    draggable: true,
                    title: "ตำแหน่งทรัพย์สิน",
                });

                setMarker(markerInstance);

                // Update coordinates when marker is dragged
                markerInstance.addListener("dragend", () => {
                    const position = markerInstance.getPosition();
                    if (position) {
                        onCoordinatesChange(position.lat(), position.lng());
                        // Reverse geocode to get address
                        reverseGeocode(position.lat(), position.lng());
                    }
                });

                // Setup autocomplete
                if (inputRef.current) {
                    const autocompleteInstance = new google.maps.places.Autocomplete(
                        inputRef.current,
                        {
                            componentRestrictions: { country: "th" },
                            fields: ["address_components", "geometry", "formatted_address"],
                        }
                    );

                    autocompleteInstance.addListener("place_changed", () => {
                        const place = autocompleteInstance.getPlace();

                        if (!place.geometry?.location) return;

                        const lat = place.geometry.location.lat();
                        const lng = place.geometry.location.lng();

                        // Update map and marker
                        mapInstance.setCenter({ lat, lng });
                        markerInstance.setPosition({ lat, lng });

                        // Update form
                        onCoordinatesChange(lat, lng);
                        if (place.formatted_address) {
                            onAddressChange(place.formatted_address);
                        }
                    });

                    setAutocomplete(autocompleteInstance);
                }
            } catch (error) {
                console.error("Error loading Google Maps:", error);
            }
        };

        initMap();
    }, []);

    const reverseGeocode = async (lat: number, lng: number) => {
        try {
            const geocoder = new google.maps.Geocoder();
            const response = await geocoder.geocode({
                location: { lat, lng },
            });

            if (response.results[0]) {
                onAddressChange(response.results[0].formatted_address);
            }
        } catch (error) {
            console.error("Reverse geocoding error:", error);
        }
    };

    const handleAddressInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        onAddressChange(e.target.value);
    };

    return (
        <div className="space-y-4">
            <div>
                <Label htmlFor="address-autocomplete" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    ค้นหาที่อยู่
                </Label>
                <Input
                    ref={inputRef}
                    id="address-autocomplete"
                    value={address}
                    onChange={handleAddressInput}
                    placeholder="พิมพ์เพื่อค้นหาที่อยู่..."
                    className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                    หรือลากปักหมุดบนแผนที่เพื่อเลือกตำแหน่ง
                </p>
            </div>

            {/* Map */}
            <div
                ref={mapRef}
                className="w-full h-80 rounded-lg border border-gray-200"
            />

            {/* Coordinates Display */}
            {latitude && longitude && (
                <div className="text-xs text-gray-500 flex gap-4">
                    <span>Lat: {parseFloat(latitude).toFixed(6)}</span>
                    <span>Lng: {parseFloat(longitude).toFixed(6)}</span>
                </div>
            )}
        </div>
    );
}
