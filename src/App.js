import './App.css'
import Card from './Card.js'

import { createTheme, ThemeProvider } from '@mui/material/styles';
function App() {

  const themeFonts = createTheme({
    typography:{
      fontFamily: ['Mozilla'],
    },
  })
  return (
    <div className="App">
      <ThemeProvider theme = {themeFonts}>
        <main className='main'>
        <Card />
        </main>
      </ThemeProvider>
    </div>
  );
}

export default App;
