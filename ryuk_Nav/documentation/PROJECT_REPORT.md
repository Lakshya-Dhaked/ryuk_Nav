# Ryuk Nav - Project Report

## 1. Project Overview
**Ryuk Nav** is an Augmented Reality (AR) Indoor Navigation System designed to address the challenge of navigating complex indoor environments where traditional GPS signals are unreliable or unavailable. The application provides real-time, turn-by-turn navigation using a combination of graph-based pathfinding algorithms and device sensors, offering an intuitive user experience similar to outdoor navigation apps but tailored for indoor spaces like college campuses, hospitals, or airports.

## 2. Problem Statement
Outdoor navigation is a solved problem thanks to GPS (Global Positioning System). However, GPS signals cannot penetrate buildings effectively, leading to:
*   **Signal Loss**: Inability to determine user location indoors.
*   **Lack of Mapping**: Indoor floor plans are rarely mapped on platforms like Google Maps.
*   **Complex Layouts**: Large institutions often have confusing corridors and multiple floors.

**Ryuk Nav** solves this by using a "Dead Reckoning" approach combined with fixed anchor points (Nodes) and visual AR cues, eliminating the need for expensive infrastructure like beacons or WiFi triangulation hardware.

## 3. Technical Architecture

### 3.1 Technology Stack
The project is built using modern mobile development frameworks to ensure cross-platform compatibility and high performance.

*   **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
    *   *Why?* Allows for rapid development of both iOS and Android applications from a single codebase.
*   **Language**: TypeScript
    *   *Why?* Provides type safety, reducing runtime errors and improving code maintainability.
*   **Sensors**: `expo-sensors` (Magnetometer, Pedometer)
    *   *Role*: Tracks user orientation (heading) and movement (steps).
*   **Graphics**: `react-native-svg`
    *   *Role*: Renders the dynamic AR arrow overlay and UI elements.

### 3.2 Key Algorithms & Data Structures

#### **A. Graph-Based Map Representation**
The indoor environment is modeled as a **Graph (G = V, E)**:
*   **Nodes (V)**: Represent physical locations (e.g., Entrance, Room 101, Staircase). Each node has coordinate data `(x, y)` relative to the floor plan.
*   **Edges (E)**: Represent walkable paths connecting two nodes. Each edge has a `weight` corresponding to the physical distance in meters.

#### **B. Dijkstra's Shortest Path Algorithm**
To determine the optimal route from a start point to a destination, the system utilizes **Dijkstra's Algorithm**.
*   **Input**: Source Node, Target Node, Graph Data.
*   **Process**:
    1.  Initialize distances to all nodes as infinite, except the start node (0).
    2.  Use a priority queue (or set) to explore the nearest unvisited node.
    3.  Relax edges: Update the distance to neighbors if a shorter path is found.
    4.  Trace back the `previous` pointers from the Target Node to reconstruct the path.
*   **Output**: An ordered list of nodes representing the shortest path.

### 3.3 Sensor Integration (The "Compass" Logic)
The application acts as a digital compass that points to the *next* node in the path, rather than True North.
1.  **Bearing Calculation**: The angle between the user's current node and the next node is calculated using trigonometry (`Math.atan2`).
2.  **Device Heading**: The device's Magnetometer provides the user's current facing direction (Azimuth).
3.  **Delta Angle**: The difference between the *Target Bearing* and *Device Heading* determines the rotation of the AR arrow.
    *   `Arrow Rotation = Target Bearing - Device Heading`

## 4. Key Modules & Implementation Details

### 4.1 Navigation Engine
*   Located in `src/utils/graph.ts`.
*   Parses `mapData.json` to build the graph in memory at runtime.
*   Efficiently handles path recalculation.

### 4.2 AR Visualization (ArrowOverlay)
*   Located in `src/components/ArrowOverlay.tsx`.
*   Uses SVG manipulation to create a 3D-perspective arrow.
*   Updates at 60fps to ensure smooth visual feedback as the user turns their phone.

### 4.3 Pedometer / Step Counter
*   Integrated to estimate distance traveled.
*   Can be used to automatically advance the user to the next node in the path once the distance threshold is met (Dead Reckoning).

## 5. System Features
*   **Offline Capability**: All map data is stored locally (`JSON`), requiring no internet connection.
*   **3D AR Interface**: Visual overlays make navigation intuitive.
*   **Dynamic Routing**: Calculates the shortest path instantly.
*   **Scalability**: New rooms and paths can be added simply by updating the JSON data file.

## 6. Future Scope
*   **Multi-Floor Navigation**: Adding Z-axis support and staircase/elevator logic.
*   **WiFi Fingerprinting**: Using WiFi signal strength (RSSI) to correct user position drift.
*   **QR Code Localization**: Scanning QR codes at key points to instantly reset/calibrate the user's exact location.
*   **Voice Guidance**: Adding Text-to-Speech specifically for visually impaired users.

## 7. Conclusion
Ryuk Nav demonstrates a practical and cost-effective approach to indoor navigation. By leveraging existing smartphone sensors and robust graph algorithms, it provides a solution that is both accessible to users and easy for administrators to maintain.
