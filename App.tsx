import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Convite from './src/components/ConviteModal/Convite';

const App:React.FC=()=> {
  const [modalConviteVisible, setModalConviteVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Central de Convites</Text>
      <Text style={styles.infoText}>Voce possui 1 novo convite recebido</Text>

      <TouchableOpacity
        style={styles.openButton}
        onPress={() => setModalConviteVisible(true)}
      >
        <MaterialIcons name="mark-email-unread" size={26} color="#FFFFFF" />
        <Text style={styles.openButtonText}>Abrir Convite (+1)</Text>
      </TouchableOpacity>

      <Convite
        visible={modalConviteVisible}
        onClose={() => setModalConviteVisible(false)}
      />
    </View>
  );
}
export default App
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E2C',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  welcomeText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoText: {
    color: '#A0A0B0',
    fontSize: 14,
    marginBottom: 24,
  },
  openButton: {
    flexDirection: 'row',
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  openButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  },
});