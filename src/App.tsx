import BudgetTracker from "./components/BudgetTracker";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header
        title="This is a business tracker"
        description="Business tracker"
      />
      <BudgetTracker />
    </>
  );
}

export default App;
