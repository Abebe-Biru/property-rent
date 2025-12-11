import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import colors from '../../themes/colors';
import PropertyCard from '../../components/ui/PropertyCard';
import HomeButton from '../../components/ui/HomeButton';

const PropertiesScreen = () => {
  const navigation = useNavigation();
  const { properties } = useSelector(state => state.properties);

  const handleViewDetails = (property) => {
    navigation.navigate('PropertyDetails', { property });
  };

  const handleRent = (property) => {
    // Handle rent action
    console.log('Renting property:', property.name);
  };

  return (
    <ScrollView style={styles.container}>
      <HomeButton />
      {/* Properties Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Available Properties</Text>
        <Text style={styles.subtitle}>Properties uploaded by property owners</Text>
      </View>
      
      {/* Properties Grid */}
      <View style={styles.propertiesGrid}>
        {properties.map(property => (
          <PropertyCard
            key={property.id}
            property={property}
            onViewDetails={handleViewDetails}
            onRent={handleRent}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginVertical: 20,
    marginTop: 80, // Add extra margin to account for the home button
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  propertiesGrid: {
    paddingBottom: 20,
  },
});

export default PropertiesScreen;