import "./App.css";
import Header from "./components/Header";
import Posts from "./components/Posts";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <Posts />
      </main>
    </div>
  );
}

export default App;
