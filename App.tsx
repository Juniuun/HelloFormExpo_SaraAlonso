import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const MAX_NAME_LENGTH = 20;

export default function App() {
  const [name, setName] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isButtonPressed, setIsButtonPressed] = useState<boolean>(false);

  const handleGreet = () => {
    Keyboard.dismiss();
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      setError('Por favor, introduzca su nombre');
      setGreeting('');
      setIsButtonPressed(true);
      return;
    }
    
    setError('');
    setGreeting(`Hola, ${trimmedName}!`);
    setIsButtonPressed(false);
  };

  const handleNameChange = (text: string) => {
    if (text.length <= MAX_NAME_LENGTH) {
      setName(text);
      if (error && text.trim()) {
        setError('');
      }
    }
  };

  const isButtonDisabled = !name.trim();
  const characterCount = name.length;
  const characterLimitWarning = characterCount >= MAX_NAME_LENGTH - 5;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        
        <LinearGradient
          colors={['#4c669f', '#3b5998', '#192f6a']}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <Ionicons name="person-circle-outline" size={60} color="white" />
            <Text style={styles.title}>Saludador Expo</Text>
          </View>
        </LinearGradient>

        <View style={styles.container}>
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>¿Cuál es tu nombre?</Text>
              <View style={[
                styles.inputWrapper,
                error && styles.inputError,
                characterLimitWarning && styles.inputWarning
              ]}>
                <Ionicons 
                  name="person-outline" 
                  size={24} 
                  color="#666" 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Escriba su nombre..."
                  placeholderTextColor="#999"
                  value={name}
                  onChangeText={handleNameChange}
                  maxLength={MAX_NAME_LENGTH}
                  autoCapitalize="words"
                  autoCorrect={false}
                  selectionColor="#3b5998"
                />
              </View>
 
              <View style={styles.counterContainer}>
                <Text style={[
                  styles.counterText,
                  characterLimitWarning && styles.counterWarning
                ]}>
                  {characterCount} / {MAX_NAME_LENGTH}
                </Text>
                {characterLimitWarning && (
                  <Text style={styles.counterHint}>
                    {characterCount === MAX_NAME_LENGTH ? 'Haz alcanzado el límite establecido' : 'Apunto de llegar al límite'}
                  </Text>
                )}
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                isButtonDisabled && styles.buttonDisabled,
                pressed && !isButtonDisabled && styles.buttonPressed
              ]}
              onPress={handleGreet}
              disabled={isButtonDisabled}
            >
              {({ pressed }) => (
                <View style={styles.buttonContent}>
                  <Ionicons 
                    name="hand-left-outline" 
                    size={24} 
                    color="white" 
                    style={styles.buttonIcon}
                  />
                  <Text style={[
                    styles.buttonText,
                    (pressed || isButtonDisabled) && styles.buttonTextPressed
                  ]}>
                    {isButtonDisabled ? 'Escribe algo primero' : '¡Saludar!'}
                  </Text>
                </View>
              )}
            </Pressable>

            <View style={styles.messagesContainer}>
              {error ? (
                <View style={styles.errorContainer}>
                  <Ionicons name="warning-outline" size={20} color="#d32f2f" />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : greeting ? (
                <View style={styles.greetingContainer}>
                  <LinearGradient
                    colors={['#e3f2fd', '#bbdefb']}
                    style={styles.greetingBubble}
                  >
                    <Ionicons name="chatbubble-ellipses-outline" size={24} color="#1976d2" />
                    <Text style={styles.greetingText}>{greeting}</Text>
                  </LinearGradient>
                </View>
              ) : (
                <View style={styles.placeholderContainer}>
                  <Text style={styles.placeholderText}>
                    Esperando un nombre...
                  </Text>
                </View>
              )}
            </View>

          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGradient: {
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 5,
    fontStyle: 'italic',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginTop: -40,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    height: 56,
    fontSize: 16,
    color: '#333',
    paddingVertical: 10,
  },
  inputIcon: {
    marginRight: 10,
  },
  inputError: {
    borderColor: '#d32f2f',
    backgroundColor: '#ffebee',
  },
  inputWarning: {
    borderColor: '#ff9800',
  },
  counterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  counterText: {
    fontSize: 12,
    color: '#666',
  },
  counterWarning: {
    color: '#ff9800',
    fontWeight: '600',
  },
  counterHint: {
    fontSize: 12,
    color: '#ff9800',
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#3b5998',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#3b5998',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#bdbdbd',
    elevation: 0,
    shadowOpacity: 0,
  },
  buttonPressed: {
    backgroundColor: '#2d4373',
    transform: [{ scale: 0.98 }],
  },
  buttonContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    marginRight: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonTextPressed: {
    opacity: 0.8,
  },
  messagesContainer: {
    minHeight: 100,
    marginBottom: 25,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#d32f2f',
  },
  errorText: {
    color: '#d32f2f',
    marginLeft: 10,
    fontSize: 14,
    flex: 1,
  },
  greetingContainer: {
    alignItems: 'center',
  },
  greetingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    borderTopLeftRadius: 5,
    maxWidth: '90%',
  },
  greetingText: {
    fontSize: 18,
    color: '#1976d2',
    marginLeft: 10,
    fontWeight: '500',
    flex: 1,
  },
  placeholderContainer: {
    padding: 20,
    alignItems: 'center',
    opacity: 0.6,
  },
  placeholderText: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  infoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  featuresList: {
    marginLeft: 5,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
  },
});