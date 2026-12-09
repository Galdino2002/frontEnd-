import { StatusBar } from 'expo-status-bar';
import {
  Image,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Bell } from 'lucide-react-native';

export default function Home() {
  const hours = '02';
  const minutes = '35';
  const seconds = '12';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.containerTitle}>
            <Text style={styles.title}>Productivity Hub</Text>
            <View style={styles.settingsButton}>
              <Settings size={22} color="#17221E" />
            </View>
          </View>

          <Text style={styles.titleCurrent}>Current Goal</Text>

          <View style={styles.containerCurrent}>
            <Image
              source={require('../assets/images.jpg')}
              style={styles.imagem}
            />
          </View>

          <Text style={styles.subTitle}>Daily Targets</Text>

          <View style={styles.containerTaskCompleted}>
            <Text style={styles.titleTasks}>Tasks Completed</Text>
            <Text style={styles.titleTasks}>6/10</Text>
          </View>

          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>

          <Text style={styles.subTitle}>Work Time</Text>

          <View style={styles.containerWorkTime}>
            {[hours, minutes, seconds].map((value, index) => (
              <View style={styles.containerTimer} key={index}>
                <Text style={styles.textContainerTimer}>{value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.containerSubtitle}>
            <Text style={styles.timeLabel}>Hours</Text>
            <Text style={styles.timeLabel}>Minutes</Text>
            <Text style={styles.timeLabel}>Seconds</Text>
          </View>

          <View style={styles.timerActions}>
            <View style={styles.buttonStart}>
              <Text style={styles.buttonText}>Focus session</Text>
            </View>
          </View>

          <Text style={styles.subTitle}>Reminders</Text>

          <View style={styles.containerReminders}>
            <View style={styles.containerBell}>
              <Bell size={22} color="#17221E" strokeWidth={2} />
            </View>
            <View style={styles.containerInfReminders}>
              <Text style={styles.textInfReminders}>Team Meeting</Text>
              <Text style={styles.textInfRemindersHours}>10:00 AM</Text>
            </View>
          </View>
        </ScrollView>
        <StatusBar style="auto" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  content: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  containerTitle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 42,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#17221E',
  },
  settingsButton: {
    position: 'absolute',
    right: 0,
    padding: 8,
  },
  imagem: {
    width: '100%',
    height: 210,
    resizeMode: 'cover',
    borderRadius: 12,
  },
  containerCurrent: {
    marginTop: 18,
  },
  titleCurrent: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#17221E',
  },
  subTitle: {
    marginTop: 24,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#17221E',
  },
  titleTasks: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '500',
    color: '#17221E',
  },
  containerTaskCompleted: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBar: {
    marginTop: 14,
    width: '100%',
    height: 8,
    backgroundColor: '#DCE8E0',
    borderRadius: 20,
    overflow: 'hidden',
  },
  progressFill: {
    width: '60%',
    height: '100%',
    backgroundColor: '#17221E',
    borderRadius: 20,
  },
  containerWorkTime: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  containerTimer: {
    flex: 1,
    backgroundColor: 'rgba(175, 174, 174, 0.5)',
    padding: 12,
    borderRadius: 8,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  textContainerTimer: {
    color: '#121714',
    fontWeight: 'bold',
    fontSize: 20,
    fontVariant: ['tabular-nums'],
  },
  containerSubtitle: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  timeLabel: {
    fontWeight: '500',
    color: '#638773',
  },
  timerActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 18,
  },
  buttonStart: {
    backgroundColor: '#38E07A',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#17221E',
  },
  containerBell: {
    marginTop: 18,
    backgroundColor: 'rgba(175, 174, 174, 0.5)',
    padding: 10,
    width: 42,
    borderRadius: 8,
  },
  containerReminders: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerInfReminders: {
    marginTop: 14,
    marginStart: 16,
  },
  textInfReminders: {
    fontSize: 16,
    fontWeight: '500',
    color: '#17221E',
  },
  textInfRemindersHours: {
    color: '#638773',
    fontWeight: '400',
    fontSize: 14,
  },
});
