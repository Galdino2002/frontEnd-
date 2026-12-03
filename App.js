import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';



export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.containerTitle}>
      <Text style={styles.title}>Productivity Hub</Text>
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>
          ⚙️
        </Text>
      </Pressable>
      </View>

      <Text style={styles.titleCurrent}>
          Currrent Goal
      </Text>


      <View style={styles.containerCurrent}> 

       <Image
       source={require('./assets/images.jpg')}
       style={styles.imagem}/>
        
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    marginHorizontal: 20,
    marginTop:50, 
  },
  containerTitle:{
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    gap:8
  },
  title:{
    fontWeight:'bold',  
    fontSize:18
    },
  button:{
    position:'absolute',
    right:'0',
  },
  buttonText:{
    fontSize:18
  },
  imagem: {
  width: 380,
  height: 200,
  resizeMode: 'cover', 
  borderRadius:12
},
containerCurrent:{
  marginTop:30,
  gap:12
},
titleCurrent:{
  fontSize:25,
  fontWeight:'bold',
  marginTop:20
}


});
