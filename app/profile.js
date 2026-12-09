import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bell,
  ChevronRight,
  Flag,
  Menu,
  Settings,
  Target,
} from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Profile() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Menu size={21} color="#17221E" />
          </View>
          <Text style={styles.title}>Profile</Text>
          <View style={styles.headerIcon}>
            <Settings size={21} color="#17221E" />
          </View>
        </View>

        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AM</Text>
          </View>
          <Text style={styles.name}>Alex Morgan</Text>
          <Text style={styles.role}>Productivity planner</Text>
          <Text style={styles.joined}>Member since 2024</Text>
        </View>

        <Text style={styles.sectionTitle}>Focus</Text>
        <View style={styles.optionRow}>
          <View style={styles.optionIcon}>
            <Target size={21} color="#17221E" />
          </View>
          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Weekly objectives</Text>
            <Text style={styles.optionDescription}>Plan the outcomes that matter</Text>
          </View>
          <ChevronRight size={19} color="#17221E" />
        </View>
        <View style={styles.optionRow}>
          <View style={styles.optionIcon}>
            <Flag size={21} color="#17221E" />
          </View>
          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Habits</Text>
            <Text style={styles.optionDescription}>Keep your routines on track</Text>
          </View>
          <ChevronRight size={19} color="#17221E" />
        </View>

        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.optionRow}>
          <View style={styles.optionIcon}>
            <Settings size={21} color="#17221E" />
          </View>
          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Appearance</Text>
            <Text style={styles.optionDescription}>Choose how the app looks</Text>
          </View>
          <ChevronRight size={19} color="#17221E" />
        </View>
        <View style={styles.optionRow}>
          <View style={styles.optionIcon}>
            <Bell size={21} color="#17221E" />
          </View>
          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Reminders</Text>
            <Text style={styles.optionDescription}>Plan time for important work</Text>
          </View>
          <ChevronRight size={19} color="#17221E" />
        </View>
        <View style={styles.optionRow}>
          <View style={styles.optionIcon}>
            <Bell size={21} color="#17221E" />
          </View>
          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Notifications</Text>
            <Text style={styles.optionDescription}>Updates for your workspace</Text>
          </View>
          <ChevronRight size={19} color="#17221E" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
  },
  header: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerIcon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#17221E',
    fontSize: 20,
    fontWeight: '700',
  },
  profile: {
    alignItems: 'center',
    paddingTop: 22,
    paddingBottom: 14,
  },
  avatar: {
    width: 94,
    height: 94,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 47,
    backgroundColor: '#E8F0EA',
    borderWidth: 5,
    borderColor: '#F6E2D6',
  },
  avatarText: {
    color: '#638773',
    fontSize: 27,
    fontWeight: '700',
  },
  name: {
    marginTop: 12,
    color: '#17221E',
    fontSize: 21,
    fontWeight: '700',
  },
  role: {
    marginTop: 3,
    color: '#638773',
    fontSize: 14,
  },
  joined: {
    marginTop: 3,
    color: '#8A9A90',
    fontSize: 13,
  },
  sectionTitle: {
    marginTop: 19,
    marginBottom: 6,
    color: '#17221E',
    fontSize: 16,
    fontWeight: '700',
  },
  optionRow: {
    minHeight: 65,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2EE',
  },
  optionIcon: {
    width: 42,
    height: 42,
    marginRight: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: '#F0F5F1',
  },
  optionText: {
    flex: 1,
    paddingVertical: 8,
  },
  optionTitle: {
    color: '#17221E',
    fontSize: 14,
    fontWeight: '600',
  },
  optionDescription: {
    marginTop: 3,
    color: '#638773',
    fontSize: 12,
  },
});