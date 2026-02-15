# Ryuk Nav - Presentation Outline

## Slide 1: Title Slide
*   **Title**: Ryuk Nav - Indoor Navigation System
*   **Subtitle**: Augmenting Reality for Seamless Indoor Mobility
*   **Name/Team Name**: [Your Name/Team]
*   **Date**: [Date]

## Slide 2: The Problem
*   **Headline**: Why do we need Indoor Navigation?
*   **Key Points**:
    *   GPS Signal is weak/absent indoors (The "Faraday Cage" effect).
    *   Complex buildings (Colleges, Hospitals) are hard to navigate.
    *   Visitors waste time asking for directions.
    *   Existing solutions (Beacons, WiFi) are expensive to install and maintain.

## Slide 3: The Solution
*   **Headline**: Ryuk Nav - A Cost-Effective AR Approach
*   **Key Points**:
    *   Uses **Smartphone Sensors** (Magnetometer, Accelerometer) instead of external hardware.
    *   **Augmented Reality (AR)** overlays for intuitive "Follow the Arrow" guidance.
    *   **Graph-Based Pathfinding** for optimal routing.
    *   **Offline First**: Works without internet.

## Slide 4: System Architecture
*   **Diagram**: [User] -> [React Native App] -> [Expo Sensors] -> [Graph Algorithm]
*   **Tech Stack**:
    *   **Frontend**: React Native + Expo (Cross-Platform).
    *   **Sensors**: Magnetometer (Compass), Pedometer (Steps).
    *   **Visualization**: React Native SVG (3D Arrow Rendering).

## Slide 5: Core Algorithm (The "Brain")
*   **Headline**: Dijkstra's Algorithm for Shortest Path
*   **Explanation**:
    *   Map is represented as a **Graph** of Nodes (Rooms) and Edges (Corridors).
    *   **Dijkstra's Algorithm** calculates the shortest distance between Start and End nodes.
    *   *Visual Tip*: Show a simple graph diagram with nodes A, B, C and weights.

## Slide 6: AR & Orientation (The "Eyes")
*   **Headline**: How the Arrow Knows Where to Point
*   **Logic**:
    *   **Target Bearing**: Mathematical angle to the next node (`atan2`).
    *   **Device Heading**: Where the phone is facing (from Compass).
    *   **Formula**: `Arrow Rotation = Target Bearing - Device Heading`.
*   *Demo*: Brief video or screenshot of the arrow turning as you turn.

## Slide 7: Implementation Strategy
*   **Map Data**: Stored as efficient JSON (Easy to update/scale).
*   **Dead Reckoning**: Counting steps to auto-progress to the next checkpoint.
*   **Optimizations**: Smooth animations (60fps) using native driver in React Native.

## Slide 8: Future Improvements
*   **Multi-Floor Support**: Handling elevators/stairs.
*   **Visual Localization**: Using the camera to recognize landmarks (QR codes or signs) to correct drift.
*   **Voice Commands**: Accessibility for visually impaired.

## Slide 9: Conclusion
*   Ryuk Nav provides a modern, scalable, and hardware-free solution to indoor navigation.
*   Bridging the gap between the physical and digital world using AR.

## Slide 10: Q&A
*   Thank you!
