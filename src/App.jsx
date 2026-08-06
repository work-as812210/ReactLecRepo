export const App = () => {
  const onClickButton = () => alert();

  const contentStyleB = {
    color: "Green",
    fontSize: "18px"
  };
  return (
    <>
      <h1 style={{ color: "red" }}>こんにちは！</h1>
      <p style={contentStyleB}>元気です</p>
      <button onClick={onClickButton}>ボタン</button>
    </>
  );
};