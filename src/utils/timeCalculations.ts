import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import type { SunTimes } from '../types';

dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Calculate sunrise and sunset times for a given location and date
 * Uses simplified astronomical calculations
 */
export function calculateSunTimes(
  latitude: number,
  longitude: number,
  date: Date = new Date()
): SunTimes {
  const jDate = getJulianDate(date);
  const century = (jDate - 2451545) / 36525;

  // Calculate solar noon
  const solarNoon = 720 - 4 * longitude - equationOfTime(century);
  const solarNoonLST = solarNoon + (date.getTimezoneOffset());

  // Calculate sunrise and sunset
  const hourAngle = hourAngleCalculation(latitude, century);
  const sunriseMinutes = solarNoonLST - 4 * hourAngle;
  const sunsetMinutes = solarNoonLST + 4 * hourAngle;

  const baseDate = dayjs(date).startOf('day');

  return {
    sunrise: baseDate.add(sunriseMinutes, 'minute').toDate(),
    sunset: baseDate.add(sunsetMinutes, 'minute').toDate(),
    solar_noon: baseDate.add(solarNoonLST, 'minute').toDate(),
  };
}

/**
 * Get current location using browser geolocation API
 */
export function getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        // Fallback to default location (New Delhi, India)
        console.warn('Geolocation error, using default location:', error);
        resolve({
          latitude: 28.6139,
          longitude: 77.2090,
        });
      }
    );
  });
}

/**
 * Check if current time is within a range of target time (for notifications)
 */
export function isWithinTimeRange(
  targetTime: Date,
  currentTime: Date = new Date(),
  rangeMinutes: number = 15
): boolean {
  const diff = Math.abs(currentTime.getTime() - targetTime.getTime());
  return diff <= rangeMinutes * 60 * 1000;
}

/**
 * Format time remaining in human-readable format
 */
export function formatTimeRemaining(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
}

/**
 * Get time until next sunrise or sunset
 */
export function getNextSunEvent(
  latitude: number,
  longitude: number
): { type: 'sunrise' | 'sunset'; time: Date; minutesUntil: number } {
  const now = new Date();
  const sunTimes = calculateSunTimes(latitude, longitude, now);

  const nowTime = now.getTime();
  const sunriseTime = sunTimes.sunrise.getTime();
  const sunsetTime = sunTimes.sunset.getTime();

  if (nowTime < sunriseTime) {
    return {
      type: 'sunrise',
      time: sunTimes.sunrise,
      minutesUntil: Math.round((sunriseTime - nowTime) / 60000),
    };
  } else if (nowTime < sunsetTime) {
    return {
      type: 'sunset',
      time: sunTimes.sunset,
      minutesUntil: Math.round((sunsetTime - nowTime) / 60000),
    };
  } else {
    // After sunset, get tomorrow's sunrise
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowSunTimes = calculateSunTimes(latitude, longitude, tomorrow);
    return {
      type: 'sunrise',
      time: tomorrowSunTimes.sunrise,
      minutesUntil: Math.round((tomorrowSunTimes.sunrise.getTime() - nowTime) / 60000),
    };
  }
}

// Helper functions for astronomical calculations

function getJulianDate(date: Date): number {
  const a = Math.floor((14 - (date.getMonth() + 1)) / 12);
  const y = date.getFullYear() + 4800 - a;
  const m = (date.getMonth() + 1) + 12 * a - 3;

  let jdn = date.getDate() + Math.floor((153 * m + 2) / 5) + 365 * y +
    Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

  const julianDate = jdn + (date.getHours() - 12) / 24 +
    date.getMinutes() / 1440 + date.getSeconds() / 86400;

  return julianDate;
}

function equationOfTime(century: number): number {
  const epsilon = obliquityCorrection(century);
  const l0 = geomMeanLongSun(century);
  const e = eccentEarthOrbit(century);
  const m = geomMeanAnomalySun(century);

  let y = Math.tan(degreesToRadians(epsilon) / 2);
  y = y * y;

  const sin2l0 = Math.sin(2 * degreesToRadians(l0));
  const sinm = Math.sin(degreesToRadians(m));
  const cos2l0 = Math.cos(2 * degreesToRadians(l0));
  const sin4l0 = Math.sin(4 * degreesToRadians(l0));
  const sin2m = Math.sin(2 * degreesToRadians(m));

  const etime = y * sin2l0 - 2 * e * sinm + 4 * e * y * sinm * cos2l0 -
    0.5 * y * y * sin4l0 - 1.25 * e * e * sin2m;

  return radiansToDegrees(etime) * 4;
}

function hourAngleCalculation(latitude: number, century: number): number {
  const declination = sunDeclination(century);
  const latRad = degreesToRadians(latitude);
  const declRad = degreesToRadians(declination);

  const hourAngle = Math.acos(
    Math.cos(degreesToRadians(90.833)) / (Math.cos(latRad) * Math.cos(declRad)) -
    Math.tan(latRad) * Math.tan(declRad)
  );

  return radiansToDegrees(hourAngle);
}

function sunDeclination(century: number): number {
  const e = obliquityCorrection(century);
  const lambda = sunApparentLong(century);

  const sint = Math.sin(degreesToRadians(e)) * Math.sin(degreesToRadians(lambda));
  return radiansToDegrees(Math.asin(sint));
}

function sunApparentLong(century: number): number {
  const o = sunTrueLong(century);
  const omega = 125.04 - 1934.136 * century;
  return o - 0.00569 - 0.00478 * Math.sin(degreesToRadians(omega));
}

function sunTrueLong(century: number): number {
  const l0 = geomMeanLongSun(century);
  const c = sunEqOfCenter(century);
  return l0 + c;
}

function sunEqOfCenter(century: number): number {
  const m = geomMeanAnomalySun(century);
  const mrad = degreesToRadians(m);
  const sinm = Math.sin(mrad);
  const sin2m = Math.sin(mrad + mrad);
  const sin3m = Math.sin(mrad + mrad + mrad);

  return sinm * (1.914602 - century * (0.004817 + 0.000014 * century)) +
    sin2m * (0.019993 - 0.000101 * century) + sin3m * 0.000289;
}

function geomMeanAnomalySun(century: number): number {
  return 357.52911 + century * (35999.05029 - 0.0001537 * century);
}

function geomMeanLongSun(century: number): number {
  let l0 = 280.46646 + century * (36000.76983 + century * 0.0003032);
  while (l0 > 360) l0 -= 360;
  while (l0 < 0) l0 += 360;
  return l0;
}

function obliquityCorrection(century: number): number {
  const e0 = meanObliquityOfEcliptic(century);
  const omega = 125.04 - 1934.136 * century;
  return e0 + 0.00256 * Math.cos(degreesToRadians(omega));
}

function meanObliquityOfEcliptic(century: number): number {
  const seconds = 21.448 - century * (46.815 + century * (0.00059 - century * 0.001813));
  return 23 + (26 + seconds / 60) / 60;
}

function eccentEarthOrbit(century: number): number {
  return 0.016708634 - century * (0.000042037 + 0.0000001267 * century);
}

function degreesToRadians(degrees: number): number {
  return degrees * Math.PI / 180;
}

function radiansToDegrees(radians: number): number {
  return radians * 180 / Math.PI;
}
