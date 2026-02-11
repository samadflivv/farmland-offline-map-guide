// import { useEffect, useState, useCallback } from 'react';
// import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
// import { FARM_CENTER, AMENITIES, MAP_OPTIONS } from '../constants/mapConfig';

// const Map = () => {
//   const [isOffline, setIsOffline] = useState(null);
//   const [userLocation, setUserLocation] = useState(null);
//   const [selectedAmenity, setSelectedAmenity] = useState(null);
//   const [map, setMap] = useState(null);

//   useEffect(() => {
//     setIsOffline(!navigator.onLine);
    
//     const handleOnline = () => setIsOffline(false);
//     const handleOffline = () => setIsOffline(true);

//     window.addEventListener('online', handleOnline);
//     window.addEventListener('offline', handleOffline);

//     return () => {
//       window.removeEventListener('online', handleOnline);
//       window.removeEventListener('offline', handleOffline);
//     };
//   }, []);

//   const onLoad = useCallback((mapInstance) => {
//     setMap(mapInstance);
//   }, []);

//   const onUnmount = useCallback(() => {
//     setMap(null);
//   }, []);

//   return (
//     <div>
//       <LoadScript googleMapsApiKey="AIzaSyA1Q5tuqDryKSV-eOIG1dXu-02aMri_4Co">
//         <GoogleMap
//           mapContainerStyle={{ height: '100vh', width: '100vw' }}
//           center={FARM_CENTER}
//           zoom={10}
//           options={MAP_OPTIONS}
//           onLoad={onLoad}
//           onUnmount={onUnmount}
//         >
//           {AMENITIES.map(amenity => (
//             <Marker
//               key={amenity.id}
//               position={amenity.position}
//               title={amenity.title}
//               onClick={() => setSelectedAmenity(amenity)}
//             />
//           ))}
//         </GoogleMap>
//       </LoadScript>
//     </div>
//   );
// };

// export default Map;

import { useEffect, useState, useCallback } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { FARM_CENTER, AMENITIES, MAP_OPTIONS } from '../constants/mapConfig';

const Map = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedAmenity, setSelectedAmenity] = useState(null);
  const [map, setMap] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error fetching user location:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }, []);

  const onLoad = useCallback((mapInstance) => {
    setMap(mapInstance);
    mapInstance.setMapTypeId('satellite'); // Set default view to satellite
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  return (
    <div>
      <LoadScript googleMapsApiKey="AIzaSyA1Q5tuqDryKSV-eOIG1dXu-02aMri_4Co">
        <GoogleMap
          mapContainerStyle={{ height: '100vh', width: '100vw' }}
          center={FARM_CENTER}
          zoom={10}
          options={{
            ...MAP_OPTIONS,
            gestureHandling: 'greedy',
            rotateControl: true, 
            mapTypeId: 'satellite', 
          }}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          {AMENITIES.map(amenity => (
            <Marker
              key={amenity.id}
              position={amenity.position}
              title={amenity.title}
              onClick={() => setSelectedAmenity(amenity)}
            />
          ))}
          {selectedAmenity && (
            <InfoWindow
              position={selectedAmenity.position}
              onCloseClick={() => setSelectedAmenity(null)}
            >
              <div style={{ fontWeight: 'bold', color: 'blue' }}>{selectedAmenity.title}</div>
            </InfoWindow>
          )}
          {userLocation && (
            <Marker
              position={userLocation}
              title="Your Location"
              icon={{
                url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
              }}
            />
          )}
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default Map;




// import { useEffect, useState, useCallback } from 'react';
// import { FARM_CENTER, AMENITIES, MAP_OPTIONS } from '../constants/mapConfig';
// import { GoogleMap, LoadScript, Marker, InfoWindow } from '@vis.gl/react-google-maps';

// const Map = () => {
//   const [userLocation, setUserLocation] = useState(null);
//   const [selectedAmenity, setSelectedAmenity] = useState(null);
//   const [map, setMap] = useState(null);

//   useEffect(() => {
//     if (navigator.geolocation) {
//       const watchId = navigator.geolocation.watchPosition(
//         (position) => {
//           setUserLocation({
//             lat: position.coords.latitude,
//             lng: position.coords.longitude,
//           });
//         },
//         (error) => {
//           console.error('Error fetching user location:', error);
//         },
//         {
//           enableHighAccuracy: true,
//           timeout: 5000,
//           maximumAge: 0,
//         }
//       );

//       return () => navigator.geolocation.clearWatch(watchId);
//     } else {
//       console.error('Geolocation is not supported by this browser.');
//     }
//   }, []);

//   const onLoad = useCallback((mapInstance) => {
//     setMap(mapInstance);
//     mapInstance.setMapTypeId('satellite'); // Set default view to satellite
//   }, []);

//   const onUnmount = useCallback(() => {
//     setMap(null);
//   }, []);

//   return (
//     <div>
//       <LoadScript googleMapsApiKey="AIzaSyA1Q5tuqDryKSV-eOIG1dXu-02aMri_4Co">
//         <GoogleMap
//           mapContainerStyle={{ height: '100vh', width: '100vw' }}
//           center={FARM_CENTER}
//           zoom={18}
//           options={{
//             ...MAP_OPTIONS,
//             gestureHandling: 'greedy', // Allows one-finger movement
//             rotateControl: true, // Enables rotation
//             mapTypeId: 'satellite', // Default to satellite view
//             tilt: 45, // Enable 3D view
//             streetViewControl: true, // Enable Street View
//           }}
//           onLoad={onLoad}
//           onUnmount={onUnmount}
//         >
//           {AMENITIES.map(amenity => (
//             <Marker
//               key={amenity.id}
//               position={amenity.position}
//               title={amenity.title}
//               onClick={() => setSelectedAmenity(amenity)}
//             />
//           ))}
//           {selectedAmenity && (
//             <InfoWindow
//               position={selectedAmenity.position}
//               onCloseClick={() => setSelectedAmenity(null)}
//             >
//               <div style={{ fontWeight: 'bold', color: 'blue' }}>{selectedAmenity.title}</div>
//             </InfoWindow>
//           )}
//           {userLocation && (
//             <Marker
//               position={userLocation}
//               title="Your Location"
//               icon={{
//                 url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
//               }}
//             />
//           )}
//         </GoogleMap>
//       </LoadScript>
//     </div>
//   );
// };

// export default Map;
























// import { useEffect, useState, useCallback } from 'react';
// import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
// import { FARM_CENTER, AMENITIES, MAP_OPTIONS } from '../constants/mapConfig';

// const Map = () => {
//   const [userLocation, setUserLocation] = useState(null);
//   const [selectedAmenity, setSelectedAmenity] = useState(null);
//   const [map, setMap] = useState(null);
//   const [locationPermission, setLocationPermission] = useState('prompt');
//   const [isOffline, setIsOffline] = useState(!navigator.onLine);

//   // Handle location permissions
//   const requestLocationAccess = useCallback(() => {
//     if ("geolocation" in navigator) {
//       navigator.permissions.query({ name: 'geolocation' }).then(permissionStatus => {
//         setLocationPermission(permissionStatus.state);
        
//         if (permissionStatus.state === 'granted') {
//           startWatching();
//         } else if (permissionStatus.state === 'prompt') {
//           navigator.geolocation.getCurrentPosition(
//             () => {
//               setLocationPermission('granted');
//               startWatching();
//             },
//             (error) => {
//               if (error.code === error.PERMISSION_DENIED) {
//                 setLocationPermission('denied');
//                 alert('Location access is required for live tracking. Please enable it in browser settings.');
//               }
//             },
//             { enableHighAccuracy: true }
//           );
//         }
        
//         permissionStatus.onchange = () => {
//           setLocationPermission(permissionStatus.state);
//         };
//       });
//     }
//   }, []);

//   // Start watching position
//   const startWatching = useCallback(() => {
//     return navigator.geolocation.watchPosition(
//       (position) => {
//         setUserLocation({
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         });
//       },
//       (error) => {
//         console.error('Location error:', error);
//         if (error.code === error.PERMISSION_DENIED) {
//           setLocationPermission('denied');
//         }
//       },
//       { enableHighAccuracy: true, maximumAge: 0 }
//     );
//   }, []);

//   useEffect(() => {
//     let watchId;
//     if (locationPermission === 'granted') {
//       watchId = startWatching();
//     }
    
//     return () => {
//       if (watchId) navigator.geolocation.clearWatch(watchId);
//     };
//   }, [locationPermission, startWatching]);

//   // Handle online/offline status
//   useEffect(() => {
//     const handleOnlineStatus = () => setIsOffline(!navigator.onLine);
//     window.addEventListener('online', handleOnlineStatus);
//     window.addEventListener('offline', handleOnlineStatus);
    
//     return () => {
//       window.removeEventListener('online', handleOnlineStatus);
//       window.removeEventListener('offline', handleOnlineStatus);
//     };
//   }, []);

//   // Map handlers
//   const onLoad = useCallback((mapInstance) => {
//     setMap(mapInstance);
//     mapInstance.setMapTypeId('satellite');
//   }, []);

//   const onUnmount = useCallback(() => {
//     setMap(null);
//   }, []);

//   return (
//     <div className="map-container">
//       {/* Location permission banner */}
//       {locationPermission !== 'granted' && (
//         <div className="location-permission-banner">
//           <h3>Location Access Required</h3>
//           <p>Enable location services to see your real-time position</p>
//           <button onClick={requestLocationAccess}>
//             {locationPermission === 'denied' ? 'Enable in Settings' : 'Allow Location Access'}
//           </button>
//         </div>
//       )}

//       {/* Offline overlay */}
//       {isOffline && (
//         <div className="offline-overlay">
//           <p>⚠️ Offline Mode - Using cached map data</p>
//         </div>
//       )}

//       <LoadScript 
//         googleMapsApiKey="AIzaSyA1Q5tuqDryKSV-eOIG1dXu-02aMri_4Co" // Fixed API key typo
//         loadingElement={<div>Loading Map...</div>}
//       >
//         <GoogleMap
//           mapContainerStyle={{ height: '100vh', width: '100vw' }}
//           center={FARM_CENTER}
//           zoom={18}
//           options={{
//             ...MAP_OPTIONS,
//             gestureHandling: 'greedy',
//             rotateControl: true,
//             mapTypeId: 'satellite',
//             tilt: 45,
//             streetViewControl: true,
//           }}
//           onLoad={onLoad}
//           onUnmount={onUnmount}
//         >
//           {AMENITIES.map(amenity => (
//             <Marker
//               key={amenity.id}
//               position={amenity.position}
//               title={amenity.title}
//               onClick={() => setSelectedAmenity(amenity)}
//               icon={{
//                 url: `/icons/${amenity.id}.png`, // Use local icons
//                 scaledSize: new window.google.maps.Size(32, 32)
//               }}
//             />
//           ))}

//           {selectedAmenity && (
//             <InfoWindow
//               position={selectedAmenity.position}
//               onCloseClick={() => setSelectedAmenity(null)}
//             >
//               <div className="info-window">
//                 <h4>{selectedAmenity.title}</h4>
//                 {isOffline && <p>Directions unavailable in offline mode</p>}
//               </div>
//             </InfoWindow>
//           )}

//           {userLocation && (
//             <Marker
//               position={userLocation}
//               title="Your Location"
//               icon={{
//                 url: '/icons/blue-dot.png',
//                 scaledSize: new window.google.maps.Size(32, 32)
//               }}
//             />
//           )}
//         </GoogleMap>
//       </LoadScript>
//     </div>
//   );
// };

// export default Map;