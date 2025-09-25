import Counter from "./assets/components/Counter";

function App() {
  return (
    <>
      <h1 className="text-center mt-5">Couter App</h1>
      <div
        style={{ minHeight: "70vh" }}
        className="d-flex justify-content-center align-items-center w-100"
      >
        <Counter />
      </div>
    </>
  );
}

export default App;
