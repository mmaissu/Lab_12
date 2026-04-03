import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Platform, StatusBar,useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ResponsiveHeaderProps {
    title: string;
    leftAction?: {
        icon: string;
        onPress: () => void;
    };
    rightAction?: {
        icon: string;
        onPress: () => void;
    };
}

export function ResponsiveHeader ({
    title,
    leftAction,
    rightAction,
}: ResponsiveHeaderProps) {
    const insets = useSafeAreaInsets();
    const { width, height } = useWindowDimensions();
    const isLandscape = width > height;
    const isTablet = width >= 768;

    return (
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="light-content" backgroundColor="#0066cc" translucent={Platform.OS === 'android'} /> 
          
          <View style={[
            styles.header,
            {
              paddingTop: Platform.OS === 'android' ? insets.top : 0,
              height: 56 + (Platform.OS === 'android' ? insets.top : 0),
            }
        ]}>
        <View style={styles.headerContent}>
          
          <View style={styles.headerLeft}>
            {leftAction && (
              <TouchableOpacity style={styles.headerButton} onPress={leftAction.onPress}>
                <Text style={styles.headerIcon}>{leftAction.icon}</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.headerCenter}>
            <Text 
              style={[styles.headerTitle, isTablet && styles.headerTitleTablet]} 
              numberOfLines={1}
            >
              {title}
            </Text>
          </View>
          <View style={styles.headerRight}>
            {rightAction && (
              <TouchableOpacity style={styles.headerButton} onPress={rightAction.onPress}>
                <Text style={styles.headerIcon}>{rightAction.icon}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#0066cc', 
  },
  header: {
    backgroundColor: '#0066cc',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4, 
      },
    }),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: 56,
  },
  headerLeft: { width: 48, alignItems: 'flex-start' },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerRight: { width: 48, alignItems: 'flex-end' },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: { fontSize: 20, color: '#fff' },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  headerTitleTablet: {
    fontSize: 22, 
  },
});