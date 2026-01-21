import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
    {month:'January',revenue:4000},
    {month:'February',revenue:5000},
    {month:'March',revenue:4000},
    {month:'April',revenue:6000}
]

const RevenueTrends = () => {
  return (
    <Card sx={{width:'100%',margin:'auto'}}>
        <CardContent>
            <Typography variant="h5">
                Revenue Trends
            </Typography>
            <Box sx={{height:400}}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="month"/>
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="revenue" stroke="#1E4A28" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </CardContent>
    </Card>
  )
}

export default RevenueTrends