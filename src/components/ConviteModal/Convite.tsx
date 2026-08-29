import React, { useState, useEffect, useRef } from 'react';
import { Modal, View, Text, TouchableOpacity, Animated } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './ConviteStyle';
import { calculateTimeLeft } from '../../utils/dateUtils';
import { EVENT_DETAILS } from '../../models/conviteModel';
import ModalMensagem from './ModelaMensagem';

export default function Convite({ visible, onClose }: any) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(EVENT_DETAILS.targetDateIso));
  const [modalMensagemVisible, setModalMensagemVisible] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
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

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(EVENT_DETAILS.targetDateIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAnimatedClose = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.7,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
        <Animated.View
          style={[
            styles.card,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <TouchableOpacity
            style={styles.closeIconButton}
            onPress={handleAnimatedClose}
          >
            <MaterialIcons name="close" size={24} color="#A0A0B0" />
          </TouchableOpacity>

          <Text style={styles.subtitle}>{EVENT_DETAILS.subtitle}</Text>
          <Text style={styles.title}>{EVENT_DETAILS.title}</Text>
          <Text style={styles.dateText}>Data: {EVENT_DETAILS.date}</Text>
          <Text style={styles.timeText}>Horario: {EVENT_DETAILS.time}</Text>

          <View style={styles.divider} />

          <Text style={styles.countdownTitle}>CONTAGEM REGRESSIVA</Text>
          <View style={styles.timerContainer}>
            <View style={styles.timeBox}>
              <Text style={styles.timeNumber}>{timeLeft.days}</Text>
              <Text style={styles.timeLabel}>Dias</Text>
            </View>
            <View style={styles.timeBox}>
              <Text style={styles.timeNumber}>{timeLeft.hours}</Text>
              <Text style={styles.timeLabel}>Horas</Text>
            </View>
            <View style={styles.timeBox}>
              <Text style={styles.timeNumber}>{timeLeft.minutes}</Text>
              <Text style={styles.timeLabel}>Min</Text>
            </View>
            <View style={styles.timeBox}>
              <Text style={styles.timeNumber}>{timeLeft.seconds}</Text>
              <Text style={styles.timeLabel}>Seg</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setModalMensagemVisible(true)}
          >
            <MaterialIcons name="card-giftcard" size={20} color="#1E1E2C" />
            <Text style={styles.actionButtonText}>Enviar Felicitacoes</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>

      <ModalMensagem
        visible={modalMensagemVisible}
        onClose={() => setModalMensagemVisible(false)}
      />
    </Modal>
  );
}