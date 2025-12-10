import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { IconButton } from 'react-native-paper';
import colors from '../../themes/colors';
import CustomButton from '../../components/ui/CustomButton';

const PropertyDetailsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { property } = route.params || {};

  if (!property) {
    return (
      <View style={styles.container}>
        <Text>Property not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Property Image */}
      <View style={[styles.image, { backgroundColor: colors.primary }]}>
        <IconButton 
          icon={property.image} 
          size={80} 
          iconColor={colors.white} 
        />
      </View>
      
      {/* Property Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{property.name}</Text>
        
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <IconButton 
              icon="account" 
              size={20} 
              iconColor={colors.textSecondary} 
            />
            <Text style={styles.metaText}>{property.owner}</Text>
          </View>
          
          <View style={styles.metaItem}>
            <IconButton 
              icon="map-marker" 
              size={20} 
              iconColor={colors.textSecondary} 
            />
            <Text style={styles.metaText}>{property.location}</Text>
          </View>
          
          <View style={styles.metaItem}>
            <IconButton 
              icon="tag" 
              size={20} 
              iconColor={colors.textSecondary} 
            />
            <Text style={styles.metaText}>{property.type}</Text>
          </View>
        </View>
        
        <Text style={styles.price}>${property.price}/day</Text>
        
        <Text style={styles.description}>
          This is a detailed description of the {property.name}. 
          It is in excellent condition and perfect for your rental needs. 
          Located in {property.location}, it is easily accessible.
        </Text>
        
        <View style={styles.actions}>
          <CustomButton 
            title="Rent Now" 
            onPress={() => console.log('Renting property')}
            style={styles.rentButton}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsContainer: {
    padding: 20,
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    elevation: 10,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  meta: {
    marginBottom: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  metaText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginLeft: 10,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: 30,
  },
  actions: {
    alignItems: 'center',
  },
  rentButton: {
    width: '100%',
    maxWidth: 300,
  },
});

export default PropertyDetailsScreen;