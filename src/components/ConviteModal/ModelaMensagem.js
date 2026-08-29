import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './ModalMensagemStyle';
import { PREDEFINED_MESSAGES } from '../../models/conviteModel';

export default function ModalMensagem({ visible, onClose }) {
  const [mensagem, setMensagem] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(null);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setMensagem('');
      setSelectedIdx(null);
      onClose();
    });
  };

  const selectPredefined = (msg, index) => {
    setMensagem(msg);
    setSelectedIdx(index);
  };

  const handleSend = () => {
    if (!mensagem.trim()) {
      Alert.alert('Atencao', 'Escreva ou selecione uma mensagem antes de enviar.');
      return;
    }
    Alert.alert('Enviado', 'Sua mensagem de felicitacoes foi enviada com sucesso!');
    handleClose();
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
        <Animated.View
          style={[
            styles.card,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Mensagem de Felicitacoes</Text>
            <TouchableOpacity onPress={handleClose}>
              <MaterialIcons name="close" size={24} color="#A0A0B0" />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Mensagens Pre-definidas:</Text>
          <View style={styles.predefinedList}>
            {PREDEFINED_MESSAGES.map((msg, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.chip,
                  selectedIdx === idx && styles.chipSelected,
                ]}
                onPress={() => selectPredefined(msg, idx)}
              >
                <Text style={styles.chipText}>{msg}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Sua Mensagem:</Text>
          <TextInput
            style={styles.input}
            multiline
            placeholder="Digite ou edite sua mensagem..."
            placeholderTextColor="#777"
            value={mensagem}
            onChangeText={(text) => {
              setMensagem(text);
              setSelectedIdx(null);
            }}
          />

          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <MaterialIcons name="send" size={18} color="#1E1E2C" />
            <Text style={styles.sendButtonText}>Enviar Felicitacoes</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}