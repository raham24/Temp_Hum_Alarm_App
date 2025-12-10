import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  API_CONFIG,
  ControlEndpoints,
  fetchTemperatureData,
  getControlState,
  sendControlCommand,
  TempData
} from '@/services/esp32-api';
import { homeStyles as styles } from '@/styles/home.styles';

export default function HomeScreen() {
  // Temperature data state
  const [tempData, setTempData] = useState<TempData | null>(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Control states
  const [alarmActive, setAlarmActive] = useState(false);
  const [ledIndicator, setLedIndicator] = useState(false);
  const [displayActive, setDisplayActive] = useState(false);
  const [controlLoading, setControlLoading] = useState<string | null>(null);

  /**
   * Fetch initial control states from ESP32
   */
  useEffect(() => {
    const fetchInitialStates = async () => {
      try {
        const [alarmState, ledState, displayState] = await Promise.all([
          getControlState(ControlEndpoints.ALARM),
          getControlState(ControlEndpoints.LED),
          getControlState(ControlEndpoints.DISPLAY),
        ]);

        setAlarmActive(alarmState.active);
        setLedIndicator(ledState.active);
        setDisplayActive(displayState.active);
        console.log('Initial control states loaded:', { alarmState, ledState, displayState });
      } catch (err) {
        console.error('Failed to fetch initial control states:', err);
      }
    };

    fetchInitialStates();
  }, []);

  /**
   * Fetch temperature data from ESP32
   */
  useEffect(() => {
    let isMounted = true;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const fetchData = async () => {
      if (!isMounted) return;

      try {
        console.log('Fetching temperature data...');
        const data = await fetchTemperatureData();
        console.log('Received data:', data);

        if (isMounted) {
          if (data.error) {
            setError(data.error);
            setConnected(false);
          } else {
            setTempData(data);
            setConnected(true);
            setError(null);
            setLastUpdate(new Date());
          }
        }
      } catch (err) {
        if (isMounted) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to fetch temperature';
          console.error('Fetch error:', errorMessage);
          setError(errorMessage);
          setConnected(false);
        }
      }
    };

    // Fetch immediately on mount
    fetchData();

    // Then poll at regular intervals
    intervalId = setInterval(fetchData, API_CONFIG.POLL_INTERVAL);

    // Cleanup on unmount
    return () => {
      isMounted = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  /**
   * Format time for display
   */
  const formatTime = (date: Date | null) => {
    if (!date) return '--:--:--';
    return date.toLocaleTimeString();
  };

  /**
   * Format date for display
   */
  const formatDate = (date: Date | null) => {
    if (!date) return '--/--/----';
    return date.toLocaleDateString();
  };

  /**
   * Toggle a control (alarm, LED, or display)
   */
  const toggleControl = async (endpoint: string, value: boolean, setter: (val: boolean) => void) => {
    setControlLoading(endpoint);
    try {
      const response = await sendControlCommand(endpoint, value);
      setter(response.active);
      console.log(`${endpoint} set to ${response.active}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : `Failed to toggle ${endpoint}`;
      console.error(`Control error (${endpoint}):`, errorMessage);
      setError(errorMessage);
    } finally {
      setControlLoading(null);
    }
  };

  /**
   * Control handlers
   */
  const handleAlarmToggle = () => {
    toggleControl(ControlEndpoints.ALARM, !alarmActive, setAlarmActive);
  };

  const handleLedToggle = () => {
    toggleControl(ControlEndpoints.LED, !ledIndicator, setLedIndicator);
  };

  const handleDisplayToggle = () => {
    toggleControl(ControlEndpoints.DISPLAY, !displayActive, setDisplayActive);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Dashboard Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>TEMPRATURE ALARM SYSTEM</Text>
          <View style={[styles.statusDot, connected ? styles.statusOnline : styles.statusOffline]} />
        </View>
        <Text style={styles.headerSubtitle}>Embedded Systems Final Project</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* System Status Bar */}
        <View style={styles.statusBar}>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>SYSTEM</Text>
            <Text style={[styles.statusValue, connected ? styles.textSuccess : styles.textDanger]}>
              {connected ? 'ONLINE' : 'OFFLINE'}
            </Text>
          </View>
          <View style={styles.statusDivider} />
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>SENSORS</Text>
            <Text style={styles.statusValue}>{connected ? '1/1' : '0/1'}</Text>
          </View>
          <View style={styles.statusDivider} />
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>MODE</Text>
            <Text style={styles.statusValue}>MONITOR</Text>
          </View>
        </View>

        {/* Control Panel */}
        <View style={styles.controlPanel}>
          <View style={styles.controlHeader}>
            <Text style={styles.controlHeaderTitle}>SYSTEM CONTROLS</Text>
            <View style={styles.controlHeaderBadge}>
              <Text style={styles.controlHeaderBadgeText}>MANUAL</Text>
            </View>
          </View>

          <View style={styles.controlsGrid}>
            {/* Alarm Control */}
            <TouchableOpacity
              style={styles.controlCard}
              onPress={handleAlarmToggle}
              disabled={controlLoading !== null}
            >
              <View style={styles.controlCardHeader}>
                <View style={styles.controlIconContainer}>
                  <Text style={styles.controlIcon}>🚨</Text>
                </View>
                <View style={[styles.controlStatusIndicator, alarmActive && styles.controlStatusActive]} />
              </View>
              <Text style={styles.controlLabel}>ALARM</Text>
              <Text style={[styles.controlStatus, alarmActive && styles.controlStatusTextActive]}>
                {controlLoading === ControlEndpoints.ALARM ? 'UPDATING...' : alarmActive ? 'ACTIVE' : 'INACTIVE'}
              </Text>
              {controlLoading === ControlEndpoints.ALARM && (
                <ActivityIndicator size="small" color="#4A90E2" style={styles.controlLoader} />
              )}
            </TouchableOpacity>

            {/* LED Indicator Control */}
            <TouchableOpacity
              style={styles.controlCard}
              onPress={handleLedToggle}
              disabled={controlLoading !== null}
            >
              <View style={styles.controlCardHeader}>
                <View style={styles.controlIconContainer}>
                  <Text style={styles.controlIcon}>💡</Text>
                </View>
                <View style={[styles.controlStatusIndicator, ledIndicator && styles.controlStatusActive]} />
              </View>
              <Text style={styles.controlLabel}>LED INDICATOR</Text>
              <Text style={[styles.controlStatus, ledIndicator && styles.controlStatusTextActive]}>
                {controlLoading === ControlEndpoints.LED ? 'UPDATING...' : ledIndicator ? 'ON' : 'OFF'}
              </Text>
              {controlLoading === ControlEndpoints.LED && (
                <ActivityIndicator size="small" color="#4A90E2" style={styles.controlLoader} />
              )}
            </TouchableOpacity>

            {/* Display Control */}
            <TouchableOpacity
              style={styles.controlCard}
              onPress={handleDisplayToggle}
              disabled={controlLoading !== null}
            >
              <View style={styles.controlCardHeader}>
                <View style={styles.controlIconContainer}>
                  <Text style={styles.controlIcon}>🖥️</Text>
                </View>
                <View style={[styles.controlStatusIndicator, displayActive && styles.controlStatusActive]} />
              </View>
              <Text style={styles.controlLabel}>DISPLAY</Text>
              <Text style={[styles.controlStatus, displayActive && styles.controlStatusTextActive]}>
                {controlLoading === ControlEndpoints.DISPLAY ? 'UPDATING...' : displayActive ? 'ON' : 'OFF'}
              </Text>
              {controlLoading === ControlEndpoints.DISPLAY && (
                <ActivityIndicator size="small" color="#4A90E2" style={styles.controlLoader} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Error State */}
        {error && !connected && (
          <View style={styles.errorPanel}>
            <View style={styles.errorHeader}>
              <Text style={styles.errorIcon}>⚠</Text>
              <Text style={styles.errorTitle}>SYSTEM ALERT</Text>
            </View>
            <Text style={styles.errorMessage}>{error}</Text>
            <View style={styles.errorFooter}>
              <ActivityIndicator size="small" color="#FF6B6B" />
              <Text style={styles.errorRetry}>Auto-retry in progress...</Text>
            </View>
          </View>
        )}

        {/* Loading State */}
        {!error && !tempData && (
          <View style={styles.loadingPanel}>
            <ActivityIndicator size="large" color="#4A90E2" />
            <Text style={styles.loadingText}>Establishing secure connection...</Text>
            <Text style={styles.loadingSubtext}>Connecting to sensor network</Text>
          </View>
        )}

        {/* Temperature Sensor Panel */}
        {tempData && (
          <View style={styles.sensorsContainer}>
            <View style={styles.sensorPanel}>
              <View style={styles.sensorHeader}>
                <View style={styles.sensorHeaderLeft}>
                  <View style={styles.sensorIcon}>
                    <Text style={styles.sensorIconText}>🌡️</Text>
                  </View>
                  <View>
                    <Text style={styles.sensorTitle}>TEMPERATURE SENSOR</Text>
                    <Text style={styles.sensorId}>SENSOR ID: TMP-001</Text>
                  </View>
                </View>
                <View style={styles.sensorStatusBadge}>
                  <Text style={styles.sensorStatusText}>ACTIVE</Text>
                </View>
              </View>

              <View style={styles.sensorBody}>
                <View style={styles.readingCard}>
                  <Text style={styles.readingLabel}>CURRENT READING</Text>
                  <View style={styles.readingValueContainer}>
                    <Text style={styles.readingValue}>{tempData.tempC.toFixed(1)}</Text>
                    <Text style={styles.readingUnit}>°C</Text>
                  </View>
                  <Text style={styles.readingSecondary}>
                    {tempData.tempF.toFixed(1)}°F
                  </Text>
                </View>

                <View style={styles.sensorMetrics}>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>HUMIDITY</Text>
                    <Text style={styles.metricValue}>{tempData.humidity.toFixed(1)}%</Text>
                  </View>
                  <View style={styles.metricDivider} />
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>HEAT INDEX</Text>
                    <Text style={styles.metricValue}>{tempData.heatC.toFixed(1)}°C</Text>
                  </View>
                </View>
              </View>

              <View style={styles.sensorFooter}>
                <Text style={styles.sensorFooterText}>
                  Last update: {formatTime(lastUpdate)}
                </Text>
                <Text style={styles.sensorFooterText}>
                  {formatDate(lastUpdate)}
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
