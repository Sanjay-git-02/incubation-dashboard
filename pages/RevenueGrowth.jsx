import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import {Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts'



 const data = [
    {
        name:'Startup A',
        revenue:4000
    },
    {
        name:'Startup B',
        revenue:5000
    },
    {
        name:'Startup C',
        revenue:3000
    },
    {
        name:'Startup D',
        revenue:6000
    }
]


const RevenueGrowth = () => {
  return (
    <Card sx={{width:'100%', margin: 'auto'}}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Revenue Growth By Startups
        </Typography>
        <Box sx={{ height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#1E4A28" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>

  )
}

export default RevenueGrowth