import Box from '@mui/material/Box'
import Navbar from './components/Navbar'
import Content from './components/Content'
import { BrowserRouter as Router, Routes } from 'react-router-dom'
import { Grid, Stack } from '@mui/material'
import DashRoutes from './components/DashRoutes'


const Home = () => {
  return (
    <Router>
      <Box sx={{ display: "flex", height: "100vh" }}>
        <Box sx={{ width: 240, bgcolor: "#eee" }}>
          <Content />
        </Box>


        <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Box sx={{ flexShrink: 0 }}>
            <Navbar />
          </Box>

          <Box sx={{ flex: 1, p: 3, overflow: "auto", bgcolor: "#f4f4f4" }}>
            <DashRoutes />
          </Box>
        </Box>
      </Box>
    </Router>


  )
}

export default Home