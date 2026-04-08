import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MathScreen from './src/MathScreen';
import QuizScreen from './src/QuizScreen';
import SummaryScreen from './src/SummaryScreen';
// import HomeScreen from './screens/HomeScreen';
// import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();

const MyStack = () => {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} /> */}
      <Stack.Screen name="MathScreen" component={MathScreen} /> 
      <Stack.Screen name="QuizScreen" component={QuizScreen} /> 
      <Stack.Screen name="SummaryScreen" component={SummaryScreen} /> 
    </Stack.Navigator>
  );
};

export default MyStack;


// import * as React from 'react';
// import {NavigationContainer} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import HomeScreen from './screens/HomeScreen'
// import ProfileScreen from './screens/ProfileScreen';
// const Stack = createNativeStackNavigator();

// const MyStack = ({navigation}) => {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         <Stack.Screen
//           name="Home"
//           component={HomeScreen}
//         //   options={{title: 'Welcome'}}
//         />
//         <Stack.Screen name="Profile" component={ProfileScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };
// export default MyStack;

// import * as React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomeScreen from './screens/HomeScreen';
// import ProfileScreen from './screens/ProfileScreen';

// const Stack = createNativeStackNavigator();

// const MyStack = () => {
//   return (
//     <Stack.Navigator>
//       <Stack.Screen name="Home" component={HomeScreen} />
//       <Stack.Screen name="Profile" component={ProfileScreen} />
//     </Stack.Navigator>
//   );
// };

// export default MyStack;
