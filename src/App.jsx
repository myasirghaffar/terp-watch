import "./App.css";
import MainProvider from "./hoc/MainProvider";
import NavigationRoutes from "./navigation/NavigationRoutes";


function App() {
  return (
    <MainProvider>
      <NavigationRoutes/>
    </MainProvider>
  );
}

export default App;
