import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import mapData from '../data/mapData.json';

interface HomeScreenProps {
    onStartNavigation: (startId: string, endId: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStartNavigation }) => {
    const [startId, setStartId] = useState(mapData.nodes[0].id);
    const [endId, setEndId] = useState(mapData.nodes[mapData.nodes.length - 1].id);

    return (
        <View style={styles.mainContainer}>
            <StatusBar barStyle="light-content" backgroundColor="#4c669f" />

            {/* Header with SVG Curve */}
            <View style={styles.headerContainer}>
                <Svg height="150" width="100%" viewBox="0 0 1440 320" style={styles.svg}>
                    <Path
                        fill="#4c669f"
                        d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
                    />
                </Svg>
                <Text style={styles.headerTitle}>College Navigator</Text>
                <Text style={styles.headerSubtitle}>Find your way around campus</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Start Location Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>📍 Where are you?</Text>
                    <View style={styles.chipContainer}>
                        {mapData.nodes.map(node => (
                            <TouchableOpacity
                                key={node.id}
                                style={[
                                    styles.chip,
                                    startId === node.id && styles.chipSelectedStart
                                ]}
                                onPress={() => setStartId(node.id)}
                            >
                                <Text style={[
                                    styles.chipText,
                                    startId === node.id && styles.chipTextSelected
                                ]}>
                                    {node.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Destination Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>🏁 Where to?</Text>
                    <View style={styles.chipContainer}>
                        {mapData.nodes.map(node => (
                            <TouchableOpacity
                                key={node.id}
                                style={[
                                    styles.chip,
                                    endId === node.id && styles.chipSelectedEnd
                                ]}
                                onPress={() => setEndId(node.id)}
                            >
                                <Text style={[
                                    styles.chipText,
                                    endId === node.id && styles.chipTextSelected
                                ]}>
                                    {node.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Start Button */}
                <TouchableOpacity
                    style={styles.startButton}
                    onPress={() => onStartNavigation(startId, endId)}
                    activeOpacity={0.8}
                >
                    <Text style={styles.startButtonText}>Start Navigation 🚀</Text>
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    headerContainer: {
        backgroundColor: '#f0f2f5',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 60,
        position: 'relative',
    },
    svg: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        zIndex: 1,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#ffffff', // Changed to white for better contrast
        marginTop: 5,
        zIndex: 1,
        opacity: 0.9,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 10,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        elevation: 4, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        marginBottom: 15,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    chip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginRight: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    chipSelectedStart: {
        backgroundColor: '#4c669f',
        borderColor: '#4c669f',
    },
    chipSelectedEnd: {
        backgroundColor: '#2e7d32',
        borderColor: '#2e7d32',
    },
    chipText: {
        fontSize: 14,
        color: '#555',
        fontWeight: '500',
    },
    chipTextSelected: {
        color: 'white',
        fontWeight: 'bold',
    },
    startButton: {
        backgroundColor: '#4c669f',
        paddingVertical: 18,
        borderRadius: 30,
        alignItems: 'center',
        elevation: 6,
        marginTop: 10,
        shadowColor: '#4c669f',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    startButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        letterSpacing: 0.5,
    },
});
