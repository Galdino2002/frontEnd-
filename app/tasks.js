import { Link } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const tasks = [
  { id: '1', title: 'Prepare the product roadmap', priority: 'High', color: '#638773' },
  { id: '2', title: 'Review design feedback', priority: 'Medium', color: '#8A9A90' },
  { id: '3', title: 'Update onboarding checklist', priority: 'Low', color: '#8A9A90' },
  { id: '4', title: 'Share sprint summary', priority: 'High', color: '#638773' },
  { id: '5', title: 'Organize research notes', priority: 'Medium', color: '#8A9A90' },
  { id: '6', title: 'Schedule stakeholder review', priority: 'Low', color: '#8A9A90' },
  { id: '7', title: 'Draft launch announcement', priority: 'High', color: '#638773' },
  { id: '8', title: 'Check accessibility updates', priority: 'Medium', color: '#8A9A90' },
  { id: '9', title: 'Archive completed requests', priority: 'Low', color: '#8A9A90' },
];

export default function Tasks() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Tasks</Text>
          <View style={styles.addButton}>
            <Plus size={22} color="#17221E" />
          </View>
        </View>

        <Text style={styles.subtitle}>Your priorities for today</Text>

        <View style={styles.taskList}>
          {tasks.map((task) => (
            <Link key={task.id} href="/task-details" asChild>
              <Pressable style={styles.taskRow}>
                <View style={styles.checkbox} />
                <View style={styles.taskText}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={[styles.taskPriority, { color: task.color }]}>
                    {task.priority} priority
                  </Text>
                </View>
              </Pressable>
            </Link>
          ))}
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#17221E',
    fontSize: 22,
    fontWeight: '700',
  },
  addButton: {
    position: 'absolute',
    right: 0,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    marginTop: 22,
    marginBottom: 10,
    color: '#638773',
    fontSize: 14,
    fontWeight: '500',
  },
  taskList: {
    marginTop: 6,
  },
  taskRow: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2EE',
  },
  checkbox: {
    width: 19,
    height: 19,
    marginRight: 16,
    borderWidth: 1.5,
    borderColor: '#C8D9CE',
    borderRadius: 4,
  },
  taskText: {
    flex: 1,
    paddingVertical: 10,
  },
  taskTitle: {
    color: '#17221E',
    fontSize: 15,
    fontWeight: '600',
  },
  taskPriority: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '500',
  },
});
