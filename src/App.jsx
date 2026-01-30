import "./App.css";
import Recipe from "./Recipe";
function App() {
  return (
    <section
      style={{
        backgroundColor: "darkblue",
        width: "450px",
        padding: "20px 40px",
        margin: "auto",
        textAlign: "start",
        color: "white",
      }}
    >
      <h1>Spiced Chai Recipe</h1>
      <h2>For two</h2>
      <Recipe drinkers={2} />
      <h2>For a gathering</h2>
      <Recipe drinkers={4} />
    </section>
  );
}

export default App;
