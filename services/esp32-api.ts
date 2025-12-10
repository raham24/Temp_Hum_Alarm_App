// ESP32 API Configuration and Services

const ESP32_IP = process.env.EXPO_PUBLIC_ESP32_IP || '192.168.1.100';
const POLL_INTERVAL = parseInt(process.env.EXPO_PUBLIC_POLL_INTERVAL || '5000', 10);

export interface TempData {
  tempC: number;
  tempF: number;
  humidity: number;
  heatC: number;
  heatF: number;
  error?: string;
}

export interface ControlState {
  active: boolean;
}

/**
 * Fetch temperature and humidity data from ESP32
 */
export const fetchTemperatureData = async (): Promise<TempData> => {
  const response = await fetch(`http://${ESP32_IP}/temp`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return await response.json();
};

/**
 * Get current state of a control endpoint
 * @param endpoint - The control endpoint (alarm, led, display)
 */
export const getControlState = async (endpoint: string): Promise<ControlState> => {
  const response = await fetch(`http://${ESP32_IP}/${endpoint}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return await response.json();
};

/**
 * Send control command to ESP32
 * @param endpoint - The control endpoint (alarm, led, display)
 * @param active - The desired state (true/false)
 */
export const sendControlCommand = async (
  endpoint: string,
  active: boolean
): Promise<ControlState> => {
  const response = await fetch(`http://${ESP32_IP}/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ active }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return await response.json();
};

/**
 * Control endpoints
 */
export const ControlEndpoints = {
  ALARM: 'alarm',
  LED: 'led',
  DISPLAY: 'display',
} as const;

/**
 * Configuration
 */
export const API_CONFIG = {
  ESP32_IP,
  POLL_INTERVAL,
} as const;
