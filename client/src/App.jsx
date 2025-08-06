import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import { AppProvider } from "./context/AppContext";
import { GameProvider } from "./context/GameContext";
import { TutorialProvider } from "./context/TutorialContext";
import TutorialBubble from "./components/Tutorial/TutorialBubble";

function App() {
  return (
    <TutorialProvider>
      <AppProvider>
        <GameProvider>
          <Router>
            <AppRoutes />
            <TutorialBubble />
          </Router>
        </GameProvider>
      </AppProvider>
    </TutorialProvider>
    // <GameProvider>
    //   <Router>
    //     <AppRoutes />
    //   </Router>
    // </GameProvider>
  );
}

export default App;
