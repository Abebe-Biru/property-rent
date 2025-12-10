import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/slices/userSlice';
import { registerUser, loginUser } from '../services/authService';
import colors from '../themes/colors';
import { USER_ROLES } from '../utils/roleUtils';

const LoginScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState(USER_ROLES.LESSEE); // Default role
  const [isLogin, setIsLogin] = useState(true); // Toggle between login and register
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const handleAuth = async () => {
    setIsLoading(true);
    
    if (isLogin) {
      // Login validation
      if (!email || !password) {
        Alert.alert('Error', 'Please fill in all fields');
        setIsLoading(false);
        return;
      }
      
      try {
        const result = await loginUser(email, password);
        if (result.success) {
          // Ensure consistent user data structure
          const userData = {
            ...result.user,
            name: result.user.fullName, // Add name alias for compatibility
          };
          dispatch(setUser(userData));
          navigation.navigate('MainApp');
        } else {
          Alert.alert('Login Failed', result.error);
        }
      } catch (error) {
        Alert.alert('Error', 'An unexpected error occurred. Please try again.');
      }
    } else {
      // Registration validation
      if (!fullName || !email || !password || !confirmPassword) {
        Alert.alert('Error', 'Please fill in all fields');
        setIsLoading(false);
        return;
      }
      
      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        setIsLoading(false);
        return;
      }
      
      try {
        const result = await registerUser({ email, password, fullName, role });
        if (result.success) {
          // Ensure consistent user data structure
          const userData = {
            ...result.user,
            name: result.user.fullName, // Add name alias for compatibility
          };
          dispatch(setUser(userData));
          navigation.navigate('MainApp');
        } else {
          Alert.alert('Registration Failed', result.error);
        }
      } catch (error) {
        Alert.alert('Error', 'An unexpected error occurred. Please try again.');
      }
    }
    
    setIsLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</Text>
        <Text style={styles.subtitle}>
          {isLogin ? 'Sign in to continue' : 'Sign up to get started'}
        </Text>

        <View style={styles.form}>
          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Enter your full name"
                autoCapitalize="words"
              />
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
            />
          </View>

          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm your password"
                secureTextEntry
              />
            </View>
            
          )}
          
          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Role</Text>
              <View style={styles.roleContainer}>
                <TouchableOpacity 
                  style={[styles.roleButton, role === USER_ROLES.LESSEE && styles.selectedRole]}
                  onPress={() => setRole(USER_ROLES.LESSEE)}
                >
                  <Text style={[styles.roleText, role === USER_ROLES.LESSEE && styles.selectedRoleText]}>Lessee</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.roleButton, role === USER_ROLES.LESSOR && styles.selectedRole]}
                  onPress={() => setRole(USER_ROLES.LESSOR)}
                >
                  <Text style={[styles.roleText, role === USER_ROLES.LESSOR && styles.selectedRoleText]}>Lessor</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Submit Button - Made more prominent */}
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={handleAuth}
            activeOpacity={0.8}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'PROCESSING...' : (isLogin ? 'SIGN IN' : 'CREATE ACCOUNT')}
            </Text>
          </TouchableOpacity>

          {/* Additional visual indicator */}
          <View style={styles.buttonIndicator}>
            <Text style={styles.buttonIndicatorText}>
              ↑ {isLogin ? 'Click to Sign In' : 'Click to Create Account'} ↑
            </Text>
          </View>

          <TouchableOpacity
            style={styles.toggleContainer}
            onPress={() => {
              setIsLogin(!isLogin);
              // Reset form when toggling
              setFullName('');
              setEmail('');
              setPassword('');
              setConfirmPassword('');
              setRole(USER_ROLES.LESSEE); // Reset to default role
            }}
          >
            <Text style={styles.toggleText}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <Text style={styles.toggleLink}>
                {isLogin ? 'Sign Up' : 'Sign In'}
              </Text>
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.guestButton}
          onPress={() => {
            const guestData = {
              id: 0,
              name: 'Guest User',
              fullName: 'Guest User', // Add fullName for consistency
              email: 'guest@example.com',
              role: 'Guest',
              memberSince: 'Today',
              avatar: 'G',
            };
            dispatch(setUser(guestData));
            navigation.navigate('MainApp');
          }}
        >
          <Text style={styles.guestText}>Continue as Guest</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
  },
  form: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonIndicator: {
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonIndicatorText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  toggleContainer: {
    padding: 15,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  toggleLink: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  guestButton: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  guestText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  roleButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fafafa',
  },
  selectedRole: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  roleText: {
    fontSize: 16,
    color: colors.text,
  },
  selectedRoleText: {
    color: colors.white,
    fontWeight: 'bold',
  },
});

export default LoginScreen;