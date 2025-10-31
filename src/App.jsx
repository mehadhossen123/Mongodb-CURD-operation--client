
import './App.css'
import User from './Component/User'
const studentPromise = fetch("http://localhost:3000/student").then((res) =>
  res.json()
);

function App() {
 

  return (
    <>
      <h1>Curd practice </h1>
      <User studentPromise={studentPromise}></User>
    </>
  );
}

export default App
