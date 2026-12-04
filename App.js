
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { Settings, Bell, House, List, CalendarDays, UserRound } from 'lucide-react-native';

import { useState } from 'react';

export default function App() {

  const [telaAtual, setTelaAtual] = useState('Home');

  return (

    <View style={styles.container}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* TELA HOME */}
        {telaAtual === 'Home' && (
          <View>

            <View style={styles.containerTitle}>
              <Text style={styles.title}>Productivity Hub</Text>

              <Pressable style={styles.button}>
                <Settings size={22} color={'#17221E'} />
              </Pressable>
            </View>

            <Text style={styles.titleCurrent}>
              Currrent Goal
            </Text>

            <View style={styles.containerCurrent}>

              <Image
                source={require('./assets/images.jpg')}
                style={styles.imagem}
              />

            </View>

            <Text style={styles.subTitle}>
              Daily Targets
            </Text>

            <View style={styles.containerTaskCompleted}>

              <Text style={styles.titleTasks}>Tasks Completed</Text>

              <Text style={styles.titleTasks}>
                6/10
              </Text>

            </View>

            <View style={styles.progressBar}>

              <View style={styles.progressFill}>
              </View>

            </View>

            <Text style={styles.subTitle}>Work Time</Text>

            <View style={styles.containerWorkTime}>

              <View style={styles.containerTimer}>
                <Text style={styles.textContainerTimer}>02</Text>
              </View>

              <View style={styles.containerTimer}>
                <Text style={styles.textContainerTimer}>35</Text>
              </View>

              <View style={styles.containerTimer}>
                <Text style={styles.textContainerTimer}>12</Text>
              </View>

            </View>

            <View style={styles.containerSubtitle}>
              <Text style={styles.hours}>Hours</Text>
              <Text style={styles.minutes}>Minutes</Text>
              <Text style={styles.secunds}>Seconds</Text>
            </View>

            <View style={styles.containerButton}>
              <Pressable style={styles.buttonStart}>
                <Text style={styles.buttonText}>Start Timer</Text>
              </Pressable>
            </View>

            <Text style={styles.subTitle}>
              Reminders
            </Text>

            <View style={styles.containerReminders}>

              <View style={styles.containerBell}>
                <Bell size={22} strokeWidth={2} />
              </View>

              <View style={styles.containerInfReminders}>
                <Text style={styles.textInfReminders}>Team Meeting</Text>
                <Text style={styles.textInfRemindersHours}>10:00 AM</Text>
              </View>

            </View>

          </View>
        )}

        {/* TELA TASKS */}
        {telaAtual === 'Tasks' && (
          <View>

            <Text style={styles.title}>
              My Tasks
            </Text>

            <Text style={styles.subTitle}>
              Here you will see your tasks.
            </Text>

          </View>
        )}
        {
          telaAtual === 'Calendar' && (
            <View>
              <Text>
                Calendar
              </Text>
            </View>
          )
        }
        {
          telaAtual === 'Profile' && (
            <View>
              <Text>
                Profile
              </Text>
            </View>
          )
        }

      </ScrollView>

      {/* BARRA DE NAVEGAÇÃO */}

      <View style={styles.containerNavigatorButton}>

        <Pressable
          style={styles.navigatorItem}
          onPress={() => setTelaAtual('Home')}
        >
          <House
            size={23}
            color={telaAtual === 'Home' ? '#17221E' : '#648875'}
          />

          <Text style={[styles.navText, telaAtual === 'Home' && styles.activeText]}>
            Home
          </Text>
        </Pressable>

        <Pressable
          style={styles.navigatorItem}
          onPress={() => setTelaAtual('Tasks')}
        >
          <List
            size={23}
            color={telaAtual === 'Tasks' ? '#17221E' : '#648875'}
          />

          <Text style={[styles.navText,telaAtual === 'Tasks' && styles.activeText]}>Tasks</Text>

        </Pressable>

        <Pressable style={styles.navigatorItem}
                    onPress={()=> setTelaAtual('Calendar')}>
          <CalendarDays size={23} 
                        color ={telaAtual === 'Calendar' ? '#17221E' : '#648875'} />
          <Text style={[styles.navText,telaAtual === 'Calendar' && styles.activeText]}>Calendar</Text>
        </Pressable>

        <Pressable style={styles.navigatorItem}
                    onPress={()=> setTelaAtual('Profile')}>
          <UserRound size={23} 
                     color ={telaAtual === 'Profile' ? '#17221E' : '#648875'} />
          <Text style={[styles.navText,telaAtual === 'Calendar' && styles.activeText]}>Profile</Text>
        </Pressable>

      </View>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 50,
  },

  containerTitle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },

  title: {
    fontWeight: 'bold',
    fontSize: 22
  },

  button: {
    position: 'absolute',
    right: '0',
  },

  buttonText: {
    fontSize: 18
  },

  imagem: {
    width: 380,
    height: 222,
    resizeMode: 'cover',
    borderRadius: 12
  },

  containerCurrent: {
    marginTop: 30,
    gap: 12
  },

  titleCurrent: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 20
  },

  subTitle: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: 'bold'
  },

  titleTasks: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'medium',
  },

  containerTaskCompleted: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  progressBar: {
    marginTop: 18,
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
    justifyContent: 'space-between'
  },

  containerTimer: {
    backgroundColor: 'rgba(175, 174, 174, 0.5)',
    padding: 12,
    borderRadius: 8,
    width: 109,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24
  },

  textContainerTimer: {
    color: '#121714',
    fontWeight: 'bold',
    fontSize: 20
  },

  containerSubtitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  hours: {
    position: 'absolute',
    marginStart: 168,
    fontWeight: 'medium',
    marginTop: 16,
  },

  minutes: {
    marginStart: 30,
    fontWeight: 'medium',
    marginTop: 16,
  },

  secunds: {
    marginEnd: 24,
    marginTop: 16
  },

  containerButton: {
    marginTop: 20,
    backgroundColor: '#38E07A',
    padding: 12,
    borderRadius: 12,
    width: 117,
    marginStart: 128,
    alignItems: 'center'
  },

  containerBell: {
    marginTop: 18,
    backgroundColor: 'rgba(175, 174, 174, 0.5)',
    padding: 10,
    width: 40,
    borderRadius: 8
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
    fontWeight: 'medium',
  },

  textInfRemindersHours: {
    color: '#638773',
    fontWeight: 'regular',
    fontSize: 14
  },

  containerNavigatorButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 75,
    gap: 7,
    marginTop: 9
  },

  activeText: {
    fontSize: 12,
    color: '#17221E',
    fontWeight: 'bold'
  },

  navigatorItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7
  },

  navText: {
    fontSize: 12,
    color: '#648875',
  },

});
