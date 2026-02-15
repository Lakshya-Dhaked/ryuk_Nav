import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';

interface ArrowOverlayProps {
    rotation: number; // in degrees
}

export const ArrowOverlay: React.FC<ArrowOverlayProps> = ({ rotation }) => {
    return (
        <View style={styles.container} pointerEvents="none">
            <View style={{ transform: [{ rotate: `${rotation}deg` }] }}>
                <Svg height="300" width="300" viewBox="0 0 100 100">
                    {/* Perspective Arrow (Looks 3D) */}
                    <Polygon
                        points="50,5 80,80 50,65 20,80"
                        fill="#00e5ff" // Cyan/Neon Blue
                        stroke="#fff"
                        strokeWidth="2"
                    />
                    {/* Shadow for depth */}
                    <Polygon
                        points="50,15 80,90 50,75 20,90"
                        fill="rgba(0,0,0,0.3)"
                    />
                </Svg>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
});
