import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Magnetometer, Pedometer } from 'expo-sensors';
import { Graph, Node } from '../utils/graph';
import mapData from '../data/mapData.json';
import { ArrowOverlay } from '../components/ArrowOverlay';

interface ARNavigationScreenProps {
    startId: string;
    endId: string;
    onExit: () => void;
}

export const ARNavigationScreen: React.FC<ARNavigationScreenProps> = ({ startId, endId, onExit }) => {
    const [permission, requestPermission] = useCameraPermissions();
    const [heading, setHeading] = useState(0);
    const [stepIndex, setStepIndex] = useState(0);
    const [currentStepCount, setCurrentStepCount] = useState(0);
    const [scannedSteps, setScannedSteps] = useState(0); // Total steps taken since app start

    // Initialize Graph
    const graph = useMemo(() => {
        const g = new Graph();
        mapData.nodes.forEach(n => g.addNode(n));
        mapData.edges.forEach(e => g.addEdge(e.from, e.to, e.distance));
        return g;
    }, []);

    // Calculate Path
    const path = useMemo(() => {
        const p = graph.findShortestPath(startId, endId);
        return p || [];
    }, [graph, startId, endId]);

    // Sensor Subscription
    useEffect(() => {
        Magnetometer.setUpdateInterval(100);
        const magnetSubscription = Magnetometer.addListener(data => {
            // Calculate heading (0 = North, 90 = East)
            let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
            angle = angle - 90; // Adjust for North
            if (angle < 0) angle += 360;
            setHeading(angle);
        });

        // Pedometer Subscription
        let pedometerSubscription: any;
        Pedometer.isAvailableAsync().then(result => {
            if (result) {
                pedometerSubscription = Pedometer.watchStepCount(result => {
                    setScannedSteps(result.steps);
                    setCurrentStepCount(prev => prev + 1);
                });
            }
        });

        return () => {
            magnetSubscription.remove();
            pedometerSubscription?.remove();
        };
    }, []);

    if (!permission?.granted) {
        return (
            <View style={styles.container}>
                <Text>Camera permission is required.</Text>
                <TouchableOpacity onPress={requestPermission} style={styles.button}><Text>Grant</Text></TouchableOpacity>
            </View>
        );
    }

    // Navigation Logic
    if (path.length === 0) return <View style={styles.container}><Text>No path found!</Text><TouchableOpacity onPress={onExit} style={styles.button}><Text>Back</Text></TouchableOpacity></View>;
    // Arrival Logic
    if (stepIndex >= path.length - 1) {
        return (
            <View style={styles.container}>
                <CameraView style={styles.camera} facing="back">
                    <View style={styles.successOverlay}>
                        <View style={styles.card}>
                            <Text style={styles.successEmoji}>🎉</Text>
                            <Text style={styles.successTitle}>You Arrived!</Text>
                            <Text style={styles.successMessage}>
                                You have reached {mapData.nodes.find(n => n.id === endId)?.name}
                            </Text>
                            <Text style={styles.stats}>Total Steps: {scannedSteps}</Text>

                            <TouchableOpacity onPress={onExit} style={styles.successButton}>
                                <Text style={styles.successBtnText}>Details / Done</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </CameraView>
            </View>
        );
    }

    const currentNodeId = path[stepIndex];
    const nextNodeId = path[stepIndex + 1];
    const currentNode = graph.nodes.get(currentNodeId);
    const nextNode = graph.nodes.get(nextNodeId);

    // Calculate Bearing to next node
    let targetBearing = 0;
    if (currentNode && nextNode) {
        const dx = nextNode.x - currentNode.x;
        const dy = nextNode.y - currentNode.y;
        // Standard Angle (0=East, 90=North)
        const angleRad = Math.atan2(dy, dx);
        let angleDeg = angleRad * (180 / Math.PI);

        // Convert to Compass Bearing (0=North, 90=East)
        // Math: 0 deg (East) -> 90 deg (North)
        // Compass: 90 deg (East) -> 0 deg (North)
        // Map: North is +Y? Let's assume standard Grid: +Y is North, +X is East.
        // If +Y is North:
        // dx=0, dy=1 -> atan2(1,0) = 90 deg. Compass North = 0.
        // dx=1, dy=0 -> atan2(0,1) = 0 deg. Compass East = 90.
        // Relation: Compass = 90 - MathAngle
        targetBearing = 90 - angleDeg;
        if (targetBearing < 0) targetBearing += 360;
    }

    // Arrow Rotation (Relative to Phone)
    // If phone faces North (0), and target is East (90), arrow should point Right (90).
    // If phone faces East (90), and target is East (90), arrow should point Up (0).
    // Formula: Arrow = Target - UserHeading
    let arrowRotation = targetBearing - heading;

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera} facing="back">
                <ArrowOverlay rotation={arrowRotation} />

                {/* HUD Overlay */}
                <View style={styles.hud}>
                    <Text style={styles.text}>Current: {mapData.nodes.find(n => n.id === currentNodeId)?.name}</Text>
                    <Text style={styles.text}>Next: {mapData.nodes.find(n => n.id === nextNodeId)?.name}</Text>

                    {/* Distance / Step Info */}
                    <View style={styles.stepsContainer}>
                        <Text style={styles.stepsText}>{Math.max(0, 15 - currentStepCount)} Steps to go</Text>
                        <Text style={styles.subText}>(Approx 10m)</Text>
                    </View>

                    <Text style={styles.debug}>Heading: {Math.round(heading)}° | Steps: {currentStepCount}</Text>

                    <TouchableOpacity
                        onPress={() => {
                            setStepIndex(i => i + 1);
                            setCurrentStepCount(0); // Reset steps for next leg
                        }}
                        style={styles.nextButton}
                    >
                        <Text style={styles.btnText}>I'm Here (Next Step)</Text>
                    </TouchableOpacity>
                </View>
            </CameraView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    camera: { flex: 1 },
    button: { padding: 20, backgroundColor: 'blue', marginTop: 20 },
    hud: {
        position: 'absolute',
        bottom: 50,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    text: { color: 'white', fontSize: 18, marginBottom: 5 },
    debug: { color: 'yellow', fontSize: 12, marginBottom: 10 },
    nextButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 5,
        marginTop: 10,
    },
    btnText: { color: 'white', fontWeight: 'bold' },
    stepsContainer: {
        backgroundColor: '#333',
        padding: 10,
        borderRadius: 8,
        marginVertical: 10,
        alignItems: 'center',
    },
    stepsText: { color: '#0f0', fontSize: 20, fontWeight: 'bold' },
    subText: { color: '#ccc', fontSize: 12 },

    // Success Screen Styles
    successOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)', // Dim background
    },
    card: {
        backgroundColor: 'white',
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        width: '80%',
        elevation: 10,
    },
    successEmoji: { fontSize: 60, marginBottom: 10 },
    successTitle: { fontSize: 28, fontWeight: 'bold', color: '#2e7d32', marginBottom: 10 },
    successMessage: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 20 },
    stats: { fontSize: 14, color: '#888', marginBottom: 20 },
    successButton: {
        backgroundColor: '#2e7d32',
        paddingHorizontal: 40,
        paddingVertical: 15,
        borderRadius: 30,
    },
    successBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});
