import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FavoritesProvider from "./Context/FavoritesContext";
import Tabs from "./screens/Tabs";

const Stack = createNativeStackNavigator()

export default function App() {


    return (

        <FavoritesProvider>
            <NavigationContainer>

         <Tabs/>

        </NavigationContainer>
        </FavoritesProvider>

  );
}


