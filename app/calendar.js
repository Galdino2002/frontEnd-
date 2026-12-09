import { CalendarDays, Clock3, Plus } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const months = [
  {
    name: 'January 2027',
    selectedDay: 15,
    weeks: [
      [null, null, null, null, 1, 2, 3],
      [4, 5, 6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15, 16, 17],
      [18, 19, 20, 21, 22, 23, 24],
      [25, 26, 27, 28, 29, 30, 31],
    ],
  },
  {
    name: 'February 2027',
    selectedDay: 12,
    weeks: [
      [1, 2, 3, 4, 5, 6, 7],
      [8, 9, 10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19, 20, 21],
      [22, 23, 24, 25, 26, 27, 28],
    ],
  },
];

const events = [
  { id: '1', title: 'Roadmap workshop', time: '9:30 AM - 10:30 AM' },
  { id: '2', title: 'Focus time', time: '1:00 PM - 2:00 PM' },
];

export default function Calendar() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <CalendarDays size={21} color="#638773" />
          <Text style={styles.title}>Calendar</Text>
          <View style={styles.addButton}>
            <Plus size={22} color="#17221E" />
          </View>
        </View>

        {months.map((month) => (
          <View key={month.name} style={styles.monthCard}>
            <Text style={styles.monthTitle}>{month.name}</Text>
            <View style={styles.weekRow}>
              {weekdays.map((day, dayIndex) => (
                <Text key={`${day}-${dayIndex}`} style={styles.weekday}>
                  {day}
                </Text>
              ))}
            </View>
            {month.weeks.map((week, weekIndex) => (
              <View key={`${month.name}-${weekIndex}`} style={styles.weekRow}>
                {week.map((day, dayIndex) => (
                  <View
                    key={`${month.name}-${weekIndex}-${dayIndex}`}
                    style={styles.dateCell}
                  >
                    {day !== null && (
                      <View
                        style={[
                          styles.dateCircle,
                          day === month.selectedDay && styles.selectedDate,
                        ]}
                      >
                        <Text
                          style={[
                            styles.dateText,
                            day === month.selectedDay && styles.selectedDateText,
                          ]}
                        >
                          {day}
                        </Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            ))}
          </View>
        ))}

        <View style={styles.agendaHeader}>
          <View>
            <Text style={styles.agendaTitle}>Agenda</Text>
            <Text style={styles.agendaDate}>Friday, January 15</Text>
          </View>
          <Text style={styles.eventCount}>2 events</Text>
        </View>

        {events.map((event) => (
          <View key={event.id} style={styles.eventRow}>
            <View style={styles.eventIcon}>
              <Clock3 size={20} color="#17221E" />
            </View>
            <View style={styles.eventText}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventTime}>{event.time}</Text>
            </View>
          </View>
        ))}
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
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
  },
  header: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    marginLeft: 8,
    color: '#17221E',
    fontSize: 21,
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
  monthCard: {
    marginTop: 12,
    paddingHorizontal: 10,
    paddingVertical: 13,
    borderRadius: 16,
    backgroundColor: '#F7F9F7',
  },
  monthTitle: {
    marginBottom: 12,
    color: '#17221E',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weekday: {
    width: '14.28%',
    paddingVertical: 7,
    color: '#8A9A90',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  dateCell: {
    width: '14.28%',
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCircle: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  selectedDate: {
    backgroundColor: '#38E07A',
  },
  dateText: {
    color: '#17221E',
    fontSize: 13,
  },
  selectedDateText: {
    fontWeight: '700',
  },
  agendaHeader: {
    marginTop: 23,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  agendaTitle: {
    color: '#17221E',
    fontSize: 20,
    fontWeight: '700',
  },
  agendaDate: {
    marginTop: 4,
    color: '#638773',
    fontSize: 13,
  },
  eventCount: {
    color: '#8A9A90',
    fontSize: 12,
  },
  eventRow: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EDF2EE',
  },
  eventIcon: {
    width: 42,
    height: 42,
    marginRight: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: '#F0F5F1',
  },
  eventText: {
    flex: 1,
  },
  eventTitle: {
    color: '#17221E',
    fontSize: 14,
    fontWeight: '600',
  },
  eventTime: {
    marginTop: 4,
    color: '#638773',
    fontSize: 12,
  },
});