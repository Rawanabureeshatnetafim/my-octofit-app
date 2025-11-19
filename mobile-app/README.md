# Device Configuration Mobile App

A mobile-responsive web application for managing device configurations and viewing IO ports.

## Features

### Configuration & Wiring Screen

The application provides a comprehensive view of device IOs and available ports:

#### Digital Outputs (DO)
- Displays 16 digital output ports (DO 1 - DO 16)
- Shows assigned devices with their names
- Provides "Assign device" button for empty ports
- Counts and displays total configured vs available ports

#### Digital Inputs (DI)
- Displays 8 digital input ports (DI 1 - DI 8)
- Shows assigned devices with their names
- Provides "Assign device" button for empty ports
- Counts and displays total configured vs available ports

#### User Interface
- Clean, mobile-responsive design
- Tab-based navigation between DO and DI views
- Back button with unsaved changes confirmation
- Educational popup on first visit (with "do not show again" option)
- Loading and error states for better UX

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

```bash
cd mobile-app
npm install
```

### Development

Start the development server:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Testing

Run the test suite:

```bash
npm test
```

### Building

Create a production build:

```bash
npm run build
```

## Configuration

The application uses environment variables for API configuration. By default, it uses a mock API for development.

To connect to a real API, set `REACT_APP_API_BASE_URL` in a `.env.local` file.

## API Integration

The application expects the following API endpoint:

### GET /api/Mobile/devices/{deviceId}/tree

Response format:
```json
{
  "deviceId": "string",
  "deviceName": "string",
  "ios": [
    {
      "id": "string",
      "name": "string",
      "ioAddress": 1,
      "ioType": {
        "id": 3,
        "name": "Digital Input"
      }
    }
  ]
}
```

Where:
- `ioType.id = 3` for Digital Inputs
- `ioType.id = 4` for Digital Outputs
- `ioAddress` determines the port position (1-16 for DO, 1-8 for DI)
