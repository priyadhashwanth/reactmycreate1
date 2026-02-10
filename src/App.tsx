import ParentComponent from "./component/ParentComponent";

const App = () => {

  const name: string = 'Krish';

  return (
    <>
      <ParentComponent
        name={name}
      />
    </>
  )
}

export default App;