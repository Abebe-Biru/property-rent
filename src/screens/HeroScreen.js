import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, clearUser } from '../store/slices/userSlice';
import colors from '../themes/colors';
import PropertyCard from '../components/ui/PropertyCard';

const { width, height } = Dimensions.get('window');

const HeroScreen = ({ navigation }) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const dispatch = useDispatch();
  const { properties } = useSelector(state => state.properties);
  const { isAuthenticated } = useSelector(state => state.user);

  // Floating animations
  const floatingAnim1 = new Animated.Value(0);
  const floatingAnim2 = new Animated.Value(0);
  const floatingAnim3 = new Animated.Value(0);

  // Start floating animations
  React.useEffect(() => {
    const animate = (anim, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 3000,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animate(floatingAnim1, 0);
    animate(floatingAnim2, 1000);
    animate(floatingAnim3, 2000);
  }, []);

  const handleLoginPress = () => {
    // Navigate to login screen if navigation is available
    if (navigation && navigation.navigate) {
      navigation.navigate('Login');
    }
  };

  const handleLogout = () => {
    // Clear user data
    dispatch(clearUser());
    // Stay on hero screen
    setMenuVisible(false);
  };

  const handleViewDetails = (property) => {
    if (navigation && navigation.navigate) {
      navigation.navigate('PropertiesTab', {
        screen: 'PropertyDetails',
        params: { property },
      });
    }
  };

  const handleRent = (property) => {
    // Handle rent action
    console.log('Renting property:', property.name);
  };

  const handleRentProperties = () => {
    // Navigate to properties list
    if (navigation && navigation.navigate) {
      navigation.navigate('PropertiesTab', {
        screen: 'Properties'
      });
    }
  };

  const handleProvideProperties = () => {
    // Navigate to add property screen
    if (navigation && navigation.navigate) {
      navigation.navigate('MainApp', {
        screen: 'AddPropertyTab'
      });
    }
  };

  const translateY1 = floatingAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const translateY2 = floatingAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const translateY3 = floatingAnim3.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  return (
    <ScrollView style={styles.container}>
      {/* Background with gradient effect */}
      <View style={styles.background} />
      
      {/* Menu Toggle Button */}
      <TouchableOpacity 
        style={styles.menuToggle}
        onPress={() => setMenuVisible(!menuVisible)}
      >
        <View style={styles.bar} />
        <View style={styles.bar} />
        <View style={styles.bar} />
      </TouchableOpacity>
      
      {/* Menu */}
      {menuVisible && (
        <View style={styles.heroMenu}>
          {!isAuthenticated ? (
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                handleLoginPress();
              }}
            >
              <Text style={styles.menuText}>Login / Register</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                handleLogout();
              }}
            >
              <Text style={styles.menuText}>Logout</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      
      {/* Floating Elements */}
      <Animated.View 
        style={[
          styles.floating,
          styles.floating1,
          { transform: [{ translateY: translateY1 }] }
        ]}
      />
      <Animated.View 
        style={[
          styles.floating,
          styles.floating2,
          { transform: [{ translateY: translateY2 }] }
        ]}
      />
      <Animated.View 
        style={[
          styles.floating,
          styles.floating3,
          { transform: [{ translateY: translateY3 }] }
        ]}
      />
      
      {/* Hero Content */}
      <View style={styles.heroContent}>
        <Text style={styles.title}>Rent Anything, Anytime, Anywhere</Text>
        <Text style={styles.subtitle}>
          Your one-stop platform for renting construction equipment, vehicles, and more. 
          Connect with providers and renters seamlessly.
        </Text>
        
        {/* Login Button - only shown when not authenticated */}
        {!isAuthenticated && (
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={handleLoginPress}
          >
            <Text style={styles.loginButtonText}>Login / Register</Text>
          </TouchableOpacity>
        )}
        
        {/* Action Buttons - shown when authenticated */}
        {isAuthenticated && (
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.rentButton]}
              onPress={handleRentProperties}
            >
              <Text style={styles.actionButtonText}>Rent Properties</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.provideButton]}
              onPress={handleProvideProperties}
            >
              <Text style={styles.actionButtonText}>Provide Properties</Text>
            </TouchableOpacity>
          </View>
        )}
        
        {/* Property Images */}
        <View style={styles.propertyImages}>
          <View style={[styles.propertyImg, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
            <Text style={styles.propertyIcon}>🚚</Text>
          </View>
          <View style={[styles.propertyImg, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
            <Text style={styles.propertyIcon}>🚜</Text>
          </View>
          <View style={[styles.propertyImg, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
            <Text style={styles.propertyIcon}>🚗</Text>
          </View>
        </View>
        
        {/* Handshake Illustration */}
        <View style={styles.handshakeContainer}>
          <Text style={styles.handshake}>🤝</Text>
        </View>
        
        {/* Featured Properties Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Properties</Text>
          <Text style={styles.sectionSubtitle}>Properties uploaded by property owners</Text>
          
          <View style={styles.propertiesGrid}>
            {properties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={() => handleViewDetails(property)}
                onRent={() => handleRent(property)}
              />
            ))}
          </View>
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
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.primary,
    opacity: 0.9,
  },
  menuToggle: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  bar: {
    width: 25,
    height: 3,
    backgroundColor: colors.white,
    marginVertical: 3,
    borderRadius: 2,
  },
  heroMenu: {
    position: 'absolute',
    top: 110,
    right: 20,
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 10,
    zIndex: 100,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuText: {
    fontSize: 16,
    color: colors.text,
  },
  floating: {
    position: 'absolute',
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  floating1: {
    width: 80,
    height: 80,
    top: '20%',
    left: '10%',
  },
  floating2: {
    width: 120,
    height: 120,
    top: '60%',
    right: '15%',
  },
  floating3: {
    width: 60,
    height: 60,
    bottom: '20%',
    left: '20%',
  },
  heroContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 100,
    paddingBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  loginButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    marginBottom: 30,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginHorizontal: 10,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  rentButton: {
    backgroundColor: colors.white,
  },
  provideButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 2,
    borderColor: colors.white,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  rentButtonText: {
    color: colors.primary,
  },
  provideButtonText: {
    color: colors.white,
  },
  propertyImages: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginVertical: 30,
    flexWrap: 'wrap',
  },
  propertyImg: {
    width: 100,
    height: 100,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 5,
  },
  propertyIcon: {
    fontSize: 30,
  },
  handshakeContainer: {
    marginVertical: 30,
  },
  handshake: {
    fontSize: 50,
    color: colors.secondary,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  section: {
    width: '100%',
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  propertiesGrid: {
    width: '100%',
  },
});

export default HeroScreen;