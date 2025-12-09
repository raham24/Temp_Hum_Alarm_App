import { StyleSheet } from 'react-native';

export const homeStyles = StyleSheet.create({
  // Main Container
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },

  // Header
  header: {
    backgroundColor: '#141B3D',
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#4A90E2',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8B9DC3',
    letterSpacing: 1,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusOnline: {
    backgroundColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  statusOffline: {
    backgroundColor: '#FF6B6B',
  },

  // Status Bar
  statusBar: {
    flexDirection: 'row',
    backgroundColor: '#141B3D',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2C3E50',
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 10,
    color: '#8B9DC3',
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 1,
  },
  statusValue: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  statusDivider: {
    width: 1,
    backgroundColor: '#2C3E50',
    marginHorizontal: 8,
  },
  textSuccess: {
    color: '#4CAF50',
  },
  textDanger: {
    color: '#FF6B6B',
  },

  // Control Panel
  controlPanel: {
    backgroundColor: '#141B3D',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2C3E50',
    marginBottom: 16,
  },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1A2347',
    borderBottomWidth: 1,
    borderBottomColor: '#2C3E50',
  },
  controlHeaderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  controlHeaderBadge: {
    backgroundColor: '#1A4D7F',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  controlHeaderBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4A90E2',
    letterSpacing: 1,
  },
  controlsGrid: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  controlCard: {
    flex: 1,
    backgroundColor: '#0A0E27',
    borderRadius: 8,
    padding: 16,
    borderWidth: 2,
    borderColor: '#2C3E50',
    alignItems: 'center',
    minHeight: 140,
  },
  controlCardHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  controlIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#141B3D',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2C3E50',
  },
  controlIcon: {
    fontSize: 24,
  },
  controlStatusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF6B6B',
  },
  controlStatusActive: {
    backgroundColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  controlLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8B9DC3',
    letterSpacing: 0.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  controlStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B6B',
    letterSpacing: 1,
  },
  controlStatusTextActive: {
    color: '#4CAF50',
  },
  controlLoader: {
    marginTop: 8,
  },

  // Error Panel
  errorPanel: {
    backgroundColor: '#2D1515',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  errorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  errorIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  errorTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B6B',
    letterSpacing: 1,
  },
  errorMessage: {
    fontSize: 14,
    color: '#FFB3B3',
    marginBottom: 12,
    lineHeight: 20,
  },
  errorFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  errorRetry: {
    fontSize: 12,
    color: '#8B9DC3',
  },

  // Loading Panel
  loadingPanel: {
    backgroundColor: '#141B3D',
    borderRadius: 8,
    padding: 40,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2C3E50',
  },
  loadingText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 16,
    fontWeight: '600',
  },
  loadingSubtext: {
    fontSize: 12,
    color: '#8B9DC3',
    marginTop: 4,
  },

  // Sensor Panel
  sensorsContainer: {
    gap: 16,
  },
  sensorPanel: {
    backgroundColor: '#141B3D',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2C3E50',
    marginBottom: 16,
  },
  sensorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1A2347',
    borderBottomWidth: 1,
    borderBottomColor: '#2C3E50',
  },
  sensorHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sensorIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#0A0E27',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4A90E2',
  },
  sensorIconText: {
    fontSize: 24,
  },
  sensorTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  sensorId: {
    fontSize: 10,
    color: '#8B9DC3',
    marginTop: 2,
  },
  sensorStatusBadge: {
    backgroundColor: '#1B5E20',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  sensorStatusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4CAF50',
    letterSpacing: 1,
  },

  // Sensor Body
  sensorBody: {
    padding: 16,
  },
  readingCard: {
    backgroundColor: '#0A0E27',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#4A90E2',
  },
  readingLabel: {
    fontSize: 10,
    color: '#8B9DC3',
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 8,
  },
  readingValueContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  readingValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#4A90E2',
    lineHeight: 56,
  },
  readingUnit: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B9DC3',
    marginTop: 8,
    marginLeft: 4,
  },
  readingSecondary: {
    fontSize: 18,
    color: '#8B9DC3',
    marginTop: 4,
  },

  // Sensor Metrics
  sensorMetrics: {
    flexDirection: 'row',
    backgroundColor: '#1A2347',
    borderRadius: 8,
    padding: 16,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 10,
    color: '#8B9DC3',
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 6,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  metricDivider: {
    width: 1,
    backgroundColor: '#2C3E50',
    marginHorizontal: 16,
  },

  // Sensor Footer
  sensorFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#0F1528',
    borderTopWidth: 1,
    borderTopColor: '#2C3E50',
  },
  sensorFooterText: {
    fontSize: 10,
    color: '#8B9DC3',
  },

  // System Info
  systemInfo: {
    backgroundColor: '#141B3D',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2C3E50',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2C3E50',
  },
  infoLabel: {
    fontSize: 12,
    color: '#8B9DC3',
  },
  infoValue: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
