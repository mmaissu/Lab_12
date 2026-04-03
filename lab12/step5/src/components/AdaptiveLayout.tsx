import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  Platform,
  Image
} from 'react-native';


interface AdaptiveLayoutProps {
  header?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

interface StatsRowProps {
  stats: Array<{ label: string; value: string }>;
}

interface ResponsiveImageProps {
  source: { uri: string };
  style?: object;
}


export function AdaptiveLayout({ header, content, footer }: AdaptiveLayoutProps) {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLandscape = width > height;

  return (
    <View style={styles.container}>
      {header && <View style={styles.header}>{header}</View>}
      
      <View style={[styles.main, isLandscape && styles.mainLandscape, isTablet && styles.mainTablet]}>
        {isTablet ? (
          <TabletLayout>{content}</TabletLayout>
        ) : (
          <PhoneLayout>{content}</PhoneLayout>
        )}
      </View>

      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );
}

function PhoneLayout({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.phoneLayout}>{children}</View>
    </ScrollView>
  );
}

function TabletLayout({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={[styles.scrollContent, styles.scrollContentTablet]}>
      <View style={styles.tabletLayout}>
        {React.Children.map(children, (child) => (
          <View style={styles.tabletItem}>{child}</View>
        ))}
      </View>
    </ScrollView>
  );
}


export function FeatureCard({ icon, title, description, variant = 'primary' }: FeatureCardProps) {
  const backgroundColors = {
    primary: '#ffffff',
    secondary: '#f0f8ff',
    accent: '#fff8f0'
  };

  return (
    <View style={[styles.featureCard, { backgroundColor: backgroundColors[variant] }]}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  );
}

export function StatsRow({ stats }: StatsRowProps) {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <View style={[styles.statsRow, isTablet && styles.statsRowTablet]}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.statItem}>
          <Text style={[styles.statValue, isTablet && styles.statValueTablet]}>{stat.value}</Text>
          <Text style={[styles.statLabel, isTablet && styles.statLabelTablet]}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
}

export function ResponsiveImage({ source, style }: ResponsiveImageProps) {
  const { width } = useWindowDimensions();
  const aspectRatio = 16 / 9;

  return (
    <View style={styles.imageContainer}>
      <Image 
        source={source} 
        style={[{ width: width - 32, height: (width - 32) / aspectRatio }, style]} 
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#0066cc',
    paddingVertical: 12,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 44 : 12,
  },
  main: {
    flex: 1,
  },
  mainLandscape: {
    flexDirection: 'row',
  },
  mainTablet: {
    paddingHorizontal: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
  },
  scrollContentTablet: {
    paddingVertical: 24,
  },
  phoneLayout: {
    paddingHorizontal: 16,
  },
  tabletLayout: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tabletItem: {
    width: '48%',
    marginBottom: 16,
  },
  footer: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  featureCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statsRowTablet: {
    paddingVertical: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0066cc',
    marginBottom: 4,
  },
  statValueTablet: {
    fontSize: 32,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
  },
  statLabelTablet: {
    fontSize: 14,
  },
  imageContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },
});
