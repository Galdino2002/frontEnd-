import { Link } from 'expo-router';
import { Bell, CalendarDays, ChevronLeft, Flag } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const task = {
  title: 'Prepare the product roadmap',
  description:
    'Outline the next product milestones, align the priorities, and prepare notes for the planning session.',
  priority: 'High',
  deadline: 'January 15, 2027',
  reminder: '9:30 AM',
};

export default function TaskDetails() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Link href="/tasks" asChild>
            <Pressable style={styles.backButton} accessibilityLabel="Back to tasks">
              <ChevronLeft size={24} color="#17221E" />
            </Pressable>
          </Link>
          <Text style={styles.headerTitle}>Task details</Text>
          <View style={styles.headerSpace} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.title}>{task.title}</Text>
          <Text style={styles.description}>{task.description}</Text>

          <Text style={styles.sectionTitle}>Priority</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Flag size={20} color="#17221E" />
            </View>
            <Text style={styles.infoText}>{task.priority}</Text>
          </View>

          <Text style={styles.sectionTitle}>Deadline</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <CalendarDays size={20} color="#17221E" />
            </View>
            <Text style={styles.infoText}>{task.deadline}</Text>
          </View>

          <Text style={styles.sectionTitle}>Reminder</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Bell size={20} color="#17221E" />
            </View>
            <Text style={styles.infoText}>{task.reminder}</Text>
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <View style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Edit task</Text>
          </View>
          <View style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Mark complete</Text>
          </View>
        </View>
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
    paddingHorizontal: 22,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#17221E',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSpace: {
    width: 40,
  },
  content: {
    paddingTop: 18,
    paddingBottom: 20,
  },
  title: {
    color: '#17221E',
    fontSize: 24,
    fontWeight: '700',
  },
  description: {
    marginTop: 12,
    color: '#46544B',
    fontSize: 15,
    lineHeight: 23,
  },
  sectionTitle: {
    marginTop: 25,
    marginBottom: 10,
    color: '#17221E',
    fontSize: 16,
    fontWeight: '700',
  },
  infoRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 42,
    height: 42,
    marginRight: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: '#F0F5F1',
  },
  infoText: {
    color: '#17221E',
    fontSize: 14,
  },
  actions: {
    paddingTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  secondaryButton: {
    minHeight: 46,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#F0F5F1',
  },
  secondaryButtonText: {
    color: '#17221E',
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    minHeight: 46,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#38E07A',
  },
  primaryButtonText: {
    color: '#17221E',
    fontSize: 14,
    fontWeight: '700',
  },
});
