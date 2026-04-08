import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image, SafeAreaView, StatusBar
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';


const MathScreen = ({navigation}) => {
  const multiplier = 5; // Fixed multiplier
  const result = 45; // Given result
  const correctAnswer = result / multiplier; // Correct answer

  const [input, setInput] = useState("");

  const handlePress = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput(input.slice(0, -1));
  };

  const checkAnswer = () => {
    if (parseInt(input) === correctAnswer) {
      Alert.alert("✅ Correct!", "Well done! The correct answer is " + correctAnswer);
    } else {
      Alert.alert("❌ Incorrect", "Try again!");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
    <StatusBar barStyle='light-content' backgroundColor={'white'} hidden={false} translucent={false}
      networkActivityIndicatorVisible={true} />
    {/* <View style={styles.container}> */}
      
                <View style={{backgroundColor:'#rgb(15,23,42)', width:350, flex:1,alignItems:'center', marginBottom:10}}>
      
      {/* Header */}
      <View style={styles.header}>
         <View style={{backgroundColor:'#ffff', alignItems:'center', justifyContent:'center', alignSelf:'center', borderRadius:5, padding:2}}>
                    <TouchableOpacity
                    // onPress={() => navigation.goBack()}
                    >
                      {/* <Text style={styles.backbutton}>⬅</Text> */}
                      <Image style={{width:17, height:17, left:3 }} resizeMode='contain' source={(require('../assets/Icons/arrow.png'))}></Image>
                    </TouchableOpacity>
                    </View>
        <Text style={styles.score}>🏆 0</Text>
        <TouchableOpacity>
        <Image style={{width:25, height:25, left:3 }} resizeMode='contain' source={(require('../assets/Icons/pause.png'))}></Image>

          {/* <Text style={styles.pause}>⏸</Text> */}
        </TouchableOpacity>
      </View>
       {/* Question */}
       <Text style={styles.question}>CORRECT ANSWER</Text>
      <View style={{flexDirection:'row', width:200, justifyContent:'flex-end', marginTop:'7.5%'}}>
       <View style={{ 
                 alignItems:'center',justifyContent
                :'center',alignSelf:'center',
               backgroundColor:'#1e2739', borderRadius:10,}}>
                <Text style={styles.equation1}>? </Text>
                </View>
                
                          <Text style={styles.equation}>* 5 = 45</Text>
                
                </View>
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false} contentContainerStyle={{}} keyboardShouldPersistTaps='handled'>
          <View style={{alignItems:'center', justifyContent:'center'}}>
     
      {/* <Text style={styles.equation}>? × {multiplier} = {result}</Text> */}

      {/* Input Display */}
      {/* <Text style={styles.inputDisplay}>{input || "?"}</Text> */}

      {/* Keypad */}
      <View style={styles.keypad}>
        {["7", "8", "9", "4", "5", "6", "1", "2", "3", "Clear", "0", "⌫"].map(
          (item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.button}
              onPress={() => {
                if (item === "Clear") handleClear();
                else if (item === "⌫") handleDelete();
                else handlePress(item);
              }}
            >
              <LinearGradient
                colors={item === "Clear" || item === "⌫" ? ["#222", "#111"] : ["#6a5acd", "#836FFF"]}
                start={{ x: 0, y: 1 }} end={{ x: 1, y: 1 }}

                style={styles.gradient}
              >
                <Text style={item === "Clear" || item === "⌫" ? [styles.buttonTextclear , styles.buttonTextcross]: styles.buttonText}>{item}</Text>
              </LinearGradient>
            </TouchableOpacity>
          )
        )}
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} 
      // onPress={checkAnswer}
      onPress={() => navigation.navigate('QuizScreen')}
      >
        <Text style={styles.submitText}>Let's Start</Text>
      </TouchableOpacity>
      </View>
      </KeyboardAwareScrollView>

    </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F24",
    alignItems: "center",
    paddingTop: 20,
  },
  header: {
    // flexDirection: "row",
    // justifyContent: "space-between",
    // width: "90%",
    // alignItems: "center",
    // marginBottom: 20,
    flexDirection:'row',
    alignItems:'center', alignSelf:'center', justifyContent:'space-between',
    width:350, paddingHorizontal:12,
    marginBottom:20,
    padding:10,
    backgroundColor:'#rgb(30,41,59)', borderBottomLeftRadius:10, borderBottomRightRadius:10,
  },
  backButton: {
    color: "#fff",
    fontSize: 24,
  },
  score: {
    color: "#fff",
    fontSize: 18,
  },
  pause: {
    color: "#fff",
    fontSize: 24,
  },
  question: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  equation: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold", marginLeft:10
    // marginBottom: 20,
  },
  equation1: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold", textAlign:'center', width:25, marginLeft:7
    // marginBottom: 20,
  },
  inputDisplay: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    // width: "80%",
    width:300, marginTop:'35%'
  },
  button: {
    // width: "30%",
    width:83,
    margin: 8,
    aspectRatio: 1,
    borderRadius: 10,
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
  },
  buttonTextclear: {
    color: "#fff",
    fontSize: 13, 
  },
  buttonTextcross: {
    color: "#fff",
    fontSize: 17,
  },
  submitButton: {
    marginTop: 20,
    backgroundColor: "#28A745",
    padding: 10,
    borderRadius: 8,
  },
  submitText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default MathScreen;
