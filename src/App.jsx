import "./App.css";
import IdCard from "./IdCard";
import RandomValue from "./random";

function App() {
  return (
    <div class="id-card.css">
      <h1>LAB | React Training</h1>
      <IdCard
        lastName="Doe"
        firstName="John"
        gender="male"
        height={176}
        birth={new Date("1992-07-14")}
        picture="https://randomuser.me/api/portraits/men/44.jpg"
      />

      <IdCard
        lastName="Delores"
        firstName="Obrien"
        gender="female"
        height={174}
        birth={new Date("1988-05-11")}
        picture="https://randomuser.me/api/portraits/women/44.jpg"

      />
      <RandomValue />
    </div>
  );
}

export default App;
