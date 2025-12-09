# Temperature Alarm System Dashboard

React Native mobile dashboard for monitoring and controlling an ESP32-based temperature alarm system.

## Features

- Real-time temperature and humidity monitoring
- Heat index calculation and display
- Remote control for alarm, LED indicator, and display
- Auto-polling with configurable intervals
- Connection status monitoring
- Error handling and auto-retry

## Tech Stack

- React Native
- Expo
- TypeScript
- ESP32 (backend device)

## Project Structure

```
final_project/
├── app/
│   └── (tabs)/
│       ├── _layout.tsx       # Tab navigation configuration
│       └── index.tsx          # Main dashboard screen
├── services/
│   └── esp32-api.ts           # ESP32 API service layer
├── styles/
│   └── home.styles.ts         # Dashboard styles
└── .env                       # Environment configuration
```

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- ESP32 device with temperature sensor

### Installation

1. Clone the repository

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your ESP32 IP address:
```
EXPO_PUBLIC_ESP32_IP=your.esp32.ip.address
EXPO_PUBLIC_POLL_INTERVAL=5000
```

### Running the App

Start the development server:
```bash
npm start
```

Run on specific platform:
```bash
npm run ios      # iOS
npm run android  # Android
npm run web      # Web
```

## ESP32 API Endpoints

The app expects the following endpoints on your ESP32:

### GET /temp
Returns temperature and humidity data.

Response:
```json
{
  "tempC": 25.5,
  "tempF": 77.9,
  "humidity": 60.0,
  "heatC": 26.2,
  "heatF": 79.2
}
```

### POST /alarm
Controls the alarm system.

Request:
```json
{
  "active": true
}
```

### POST /led
Controls the LED indicator.

Request:
```json
{
  "active": true
}
```

### POST /display
Controls the display.

Request:
```json
{
  "active": true
}
```

## Configuration

### Environment Variables

- `EXPO_PUBLIC_ESP32_IP`: ESP32 device IP address
- `EXPO_PUBLIC_POLL_INTERVAL`: Data polling interval in milliseconds (default: 5000)

### Modifying API Configuration

Edit `services/esp32-api.ts` to customize:
- API endpoints
- Request headers
- Error handling
- Response parsing

### Styling

All styles are centralized in `styles/home.styles.ts`. Modify this file to customize the dashboard appearance.

## Development

### Code Organization

- **Services Layer**: API calls and data fetching (`services/esp32-api.ts`)
- **Styles**: All StyleSheet definitions (`styles/home.styles.ts`)
- **Components**: UI components and business logic (`app/(tabs)/index.tsx`)

### Key Components

- **Control Panel**: Three toggle buttons for alarm, LED, and display
- **Status Bar**: System status, sensor count, and mode indicator
- **Temperature Panel**: Current readings with humidity and heat index
- **System Info**: Connection details and configuration

## Troubleshooting

### Cannot connect to ESP32
- Verify ESP32 IP address in `.env`
- Ensure mobile device is on the same network as ESP32
- Check ESP32 web server is running
- Verify firewall settings

### Controls not responding
- Check ESP32 endpoint implementation
- Verify request/response format matches API specification
- Review console logs for error messages

### App crashes on startup
- Clear Expo cache: `npx expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run lint`

## License

This project is for educational purposes.
