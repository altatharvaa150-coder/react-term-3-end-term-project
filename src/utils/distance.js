// src/utils/distance.js

/**
 * Calculates the distance between two points on the Earth's surface using the Haversine formula.
 * @param {number} lat1 - Latitude of the first point
 * @param {number} lon1 - Longitude of the first point
 * @param {number} lat2 - Latitude of the second point
 * @param {number} lon2 - Longitude of the second point
 * @returns {number} Distance in kilometers
 */
export function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * Calculates a score based on the distance.
 * Max score is 5000. It scales down exponentially based on distance.
 * @param {number} distanceInKm 
 * @returns {number} Score from 0 to 5000
 */
export function calculateScore(distanceInKm) {
  // If they are within 50km, they basically got it exact.
  if (distanceInKm <= 50) return 5000;
  
  // Exponential decay formula, adjust the denominator to make it harder/easier
  // 5000 * e^(-distance/2000)
  const score = Math.floor(5000 * Math.exp(-distanceInKm / 2000));
  
  return Math.max(0, score);
}
