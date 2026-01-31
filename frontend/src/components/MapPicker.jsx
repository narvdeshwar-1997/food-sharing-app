import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { useState, useCallback } from 'react';

const mapContainerStyle = {
  width: '100%',
  height: '400px',
};

const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060, // New York City
};

/**
 * MapPicker Component
 * Interactive map for selecting location
 */
const MapPicker = ({ location, onLocationChange }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  });

  const [map, setMap] = useState(null);

  const center = location
    ? { lat: location.coordinates[1], lng: location.coordinates[0] }
    : defaultCenter;

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const handleMapClick = (e) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();

    onLocationChange({
      type: 'Point',
      coordinates: [lng, lat],
    });
  };

  const handleMarkerDragEnd = (e) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();

    onLocationChange({
      type: 'Point',
      coordinates: [lng, lat],
    });
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onLocationChange({
            type: 'Point',
            coordinates: [longitude, latitude],
          });
          if (map) {
            map.panTo({ lat: latitude, lng: longitude });
          }
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  if (!isLoaded) {
    return (
      <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center mb-2">
        <label className="label">Pickup Location</label>
        <button
          type="button"
          onClick={handleCurrentLocation}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          Use my current location
        </button>
      </div>

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={13}
        onLoad={onLoad}
        onUnmount={onUnmount}
        onClick={handleMapClick}
      >
        {location && (
          <Marker
            position={center}
            draggable={true}
            onDragEnd={handleMarkerDragEnd}
          />
        )}
      </GoogleMap>

      <p className="text-sm text-gray-600 dark:text-gray-400">
        Click on the map or drag the marker to set pickup location
      </p>

      {location && (
        <div className="text-xs text-gray-500 dark:text-gray-500">
          Coordinates: {location.coordinates[1].toFixed(6)}, {location.coordinates[0].toFixed(6)}
        </div>
      )}
    </div>
  );
};

/**
 * MapView Component
 * Display map with markers for food posts
 */
export const MapView = ({ posts, center, onMarkerClick }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  });

  const [map, setMap] = useState(null);

  const mapCenter = center || defaultCenter;

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  if (!isLoaded) {
    return (
      <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={mapCenter}
      zoom={12}
      onLoad={onLoad}
      onUnmount={onUnmount}
    >
      {posts.map((post) => {
        if (!post.pickupLocation?.coordinates) return null;

        const position = {
          lat: post.pickupLocation.coordinates[1],
          lng: post.pickupLocation.coordinates[0],
        };

        return (
          <Marker
            key={post._id}
            position={position}
            onClick={() => onMarkerClick && onMarkerClick(post)}
            icon={{
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="15" fill="#22c55e" stroke="white" stroke-width="3"/>
                  <text x="20" y="26" font-size="20" text-anchor="middle" fill="white">🍕</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(40, 40),
            }}
          />
        );
      })}
    </GoogleMap>
  );
};

export default MapPicker;
