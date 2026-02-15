# 📍 Ryuk Nav - Indoor Navigation System

**Ryuk Nav** is an Augmented Reality (AR) Indoor Navigation application designed to guide users through complex indoor environments (like college campuses) where GPS signals are weak or nonexistent.

It uses a **Graph-based Pathfinding algorithm** combined with **Device Sensors (Magnetometer/Pedometer)** to provide real-time directional cues via a camera overlay.

---

## 🚀 Features

*   **AR Navigation**: Real-time 2D/3D arrow overlay pointing to the next destination.
*   **Graph-Based Routing**: Uses Dijkstra's algorithm to find the shortest path between rooms.
*   **Step Counter**: Integrated Pedometer to track distance and auto-progress navigation.
*   **Modern UI**: Beautiful, responsive interface with intuitive location selection.
*   **Offline Capable**: Does not require an active internet connection for navigation (uses local map data).

---

## 🛠️ Tech Stack

*   **Framework**: [React Native](https://reactnative.dev/) (via [Expo](https://expo.dev/))
*   **Language**: TypeScript
*   **Sensors**: `expo-sensors` (Magnetometer, Pedometer)
*   **Camera**: `expo-camera`
*   **Graphics**: `react-native-svg` (for Custom UI and Arrows)

---

## 📂 Project Structure

```text
Ryuk-Nav/
├── assets/                 # Images and icons
├── src/
│   ├── components/         # Reusable UI components
│   │   └── ArrowOverlay.tsx # The AR Arrow Logic
│   ├── data/               # Map Data (The "Brain")
│   │   └── mapData.json    # Nodes & Edges definition
│   ├── screens/            # App Screens
│   │   ├── HomeScreen.tsx      # Location Selection
│   │   └── ARNavigationScreen.tsx # Camera & AR View
│   └── utils/              # Helper Logic
│       └── graph.ts        # Pathfinding Algorithm (Dijkstra)
├── App.tsx                 # Main Entry Point
├── app.json                # Expo Configuration
└── package.json            # Dependencies
```

---

## ⚡ Getting Started

### Prerequisites
1.  **Node.js** installed on your computer.
2.  **Expo Go** app installed on your Android/iOS phone.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd Ryuk-Nav
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the Server:**
    ```bash
    npx expo start
    ```

---

## 📱 How to Run on Your Phone

1.  Run `npx expo start` in your terminal.
2.  You will see a **QR Code**.
3.  Open the **Expo Go** app on your phone.
4.  **Scan the QR Code**.
    *   *Android*: Use the Expo app to scan.
    *   *iOS*: Use the default Camera app.
5.  Allow **Camera** and **Motion** permissions when prompted.

---

## 🗺️ How to Customize the Map

To adapt this for your own college/building:

1.  Open `src/data/mapData.json`.
2.  **Add Nodes**: Define key locations (Entrance, Labs, Rooms).
    ```json
    { "id": "room_101", "name": "Room 101", "x": 10, "y": 20 }
    ```
3.  **Add Edges**: Connect the nodes to define walkable paths.
    ```json
    { "from": "entrance", "to": "room_101", "distance": 10 }
    ```
4.  Restart the app to see your new map!

---

## 🤝 Contributing

Feel free to submit issues or pull requests. For major changes, please open an issue first to discuss what you would like to change.

---

**Built with ❤️ for the Final Year Project.**
