import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, Modal , Button, SafeAreaView, StatusBar} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const QuizScreen = ({navigation}) => {
  // const navigation = useNavigation();
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  
  const [question, setQuestion] = useState({});
  const [input, setInput] = useState("");
  const [quizHistory, setQuizHistory] = useState([]);

  useEffect(() => {
    generateQuestion();
    console.log("Score Updated:", score);

  },[score]);

  const generateQuestion = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setQuestion({ num1, num2, answer: num1 * num2 });
    setInput("");
  };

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
    const userAnswer = parseInt(input);
    const correctAnswer = question.answer;

    const newAttempt = {
      question: `${question.num1} × ${question.num2} = ?`,
      userAnswer,
      correctAnswer,
      isCorrect: userAnswer === correctAnswer,
    };

    setQuizHistory([...quizHistory, newAttempt]);

    if (userAnswer === correctAnswer) {
      Alert.alert("✅ Correct!", "Great job!", [{ text: "Next", onPress: generateQuestion }]);
    } else {
      Alert.alert("❌ Incorrect", `The correct answer was ${correctAnswer}`, [
        { text: "Next", onPress: generateQuestion },
      ]);
    }

    if (quizHistory.length === 4) {
      navigation.navigate("SummaryScreen", { quizHistory: [...quizHistory, newAttempt] });
    }
  };

  // When the answer is correct
  // const handleCorrectAnswer = () => {
  //     setScore(prevScore => prevScore + 10);
  // };
  const [isPaused, setIsPaused] = useState(false);

  const handlePause = () => {
      setIsPaused(true);
  };

  

  const togglePause = () => {
      setIsPaused(prev => !prev);
  };

  const handleAnswer = (userAnswer) => {
    if (isPaused) return; // Don't change score if paused

    const correctAnswer = 9; // Example correct answer
    // const correctAnswer = userAnswer; // Example correct answer

    setAttempts(prev => prev + 1); // Increase attempt count

    if (userAnswer === correctAnswer) {
        console.log("✅ Correct Answer! Increasing Score...");
        setScore(prevScore => prevScore + 10); // Ensure correct state update
    } else {
        console.log("❌ Wrong Answer! Score remains the same.");
    }
};


  return (
     <SafeAreaView style={styles.container}>
        <StatusBar barStyle='light-content' backgroundColor={'white'} hidden={false} translucent={false}
          networkActivityIndicatorVisible={true} />
    {/* <View style={styles.container}> */}
      {/* // Pause Modal */}
{isPaused && (
    <Modal visible={isPaused} transparent={true}>
        <View style={styles.modalContainer}>
            <Text>Game Paused</Text>
            <Button title="Resume" onPress={() => setIsPaused(false)} />
        </View>
    </Modal>
)}
 {/* Header */}
 <View style={styles.header}>
                 <View style={{backgroundColor:'#ffff', alignItems:'center', justifyContent:'center', alignSelf:'center', borderRadius:5, padding:2}}>
                            <TouchableOpacity
                            onPress={() => navigation.navigate('MathScreen')}
                            // onPress={() => navigation.goBack()}
                            >
                              {/* <Text style={styles.backbutton}>⬅</Text> */}
                              <Image style={{width:17, height:17, left:3 }} resizeMode='contain' source={(require('../assets/Icons/arrow.png'))}></Image>
                            </TouchableOpacity>
                            </View>
                {/* <Text style={styles.score}>🏆 0</Text> */}
                {/* <Text style={styles.scoreText}>🏆 {score}</Text> */}
                {/* <View>
        <Text style={styles.scoreText}>🏆 {score}</Text> 
        <Button title="Correct Answer" onPress={handleCorrectAnswer} />
    </View> */}
     
                              <TouchableOpacity style={{}}
                              onPress={handleAnswer}>
 {/* <Text style={styles.scoreText}>🏆 {score}</Text>  */}
 {/* <Button onPress={() => handleAnswer(9)} title="Test Correct Answer" /> */}

 <Text style={styles.scoreText}>🏆  {score}</Text>
{/* <Text style={styles.attemptText}>Attempts: {attempts}</Text> */}

 </TouchableOpacity>
                             {/* </LinearGradient> */}
                <TouchableOpacity>
                {/* // Pause Button
    <Icon name="pause" size={24} color="white" /> */}
</TouchableOpacity>


<TouchableOpacity onPress={handlePause}>

                <Image style={{width:25, height:25, left:3 }} resizeMode='contain' source={(require('../assets/Icons/pause.png'))}></Image>
        
                  {/* <Text style={styles.pause}>⏸</Text> */}
                </TouchableOpacity>
              </View>
              <Text style={styles.score}>📝 Question {quizHistory.length + 1} / 5</Text>
              <Text style={styles.question}>What is {question.num1} × {question.num2}?</Text>

{/* Input Display */}
<Text style={styles.inputDisplay}>{input || "?"}</Text>
<KeyboardAwareScrollView showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false} contentContainerStyle={{}} keyboardShouldPersistTaps='handled'>
          <View style={{alignItems:'center', justifyContent:'center'}}>
      {/* Header */}
      {/* <View style={styles.header}> */}
         
      {/* </View> */}

      {/* Question */}
    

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
              {/* <LinearGradient colors={["#6a5acd", "#836FFF"]} style={styles.gradient}>
                <Text style={styles.buttonText}>{item}</Text>
                
              </LinearGradient> */}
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
      onPress={checkAnswer}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
    </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F24", alignItems: "center", paddingTop: 20 },
  scoreText: {
    color: "#fff",
    fontSize: 18, marginLeft:'45%'
  },
  // header: { width: "90%", alignItems: "center", marginBottom: 20 },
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
  score: { color: "#fff", fontSize: 18 },
  question: { color: "#fff", fontSize: 24, fontWeight: "bold", marginTop: 25, },
  inputDisplay: { color: "#fff", fontSize: 28, fontWeight: "bold", marginTop: 20,  },
  keypad: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center",     width:300, marginTop:'35%'
    // width: "80%" 
  },
  button: { 
    // width:'30%'
    width: 83, margin: 8, aspectRatio: 1, borderRadius: 10 },
    buttonTextclear: {
      color: "#fff",
      fontSize: 13, 
    },
    buttonTextcross: {
      color: "#fff",
      fontSize: 17,
    },
  gradient: { flex: 1, justifyContent: "center", alignItems: "center", borderRadius: 10 },
  gradientclick: { width: 100, height:30,alignSelf:'center', justifyContent: "center", alignItems: "center", borderRadius: 10 },
  buttonText: { color: "#fff", fontSize: 20 },
  submitButton: { marginTop: 20, backgroundColor: "#28A745", padding: 10, borderRadius: 8 },
  submitText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    // width: "80%",
    width:300, 
    marginTop:'35%', 
    bottom:'10%'
  },
});

export default QuizScreen;
