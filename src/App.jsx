import { createGlobalStyle } from "styled-components";

import FormValidation from "./components/FormValidation";

function App() {
  const GlobalStyle = createGlobalStyle`
  *{
  spadding:0;
  margin:0;
  box-sizing:border-box;
  }

  body{
  width:100%;
  font-family:"Poppins" san-serif;
  background:#f3f4f6;
  color:#1f2937;
  display:flex;
  justify-content:center;
  align-items:center;
  height:100vh;
`;

  return (
    <div>
      <GlobalStyle />
      <FormValidation />
    </div>
  );
}

export default App;
