import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const StartupMentorConnections = () => {

    const connectionsData = [
        {startup:"Startup A",mentors:7,hours:40},
        {startup:"Startup B",mentors:4,hours:25},
        {startup:"Startup C",mentors:3,hours:20},
        {startup:"Startup C",mentors:2,hours:15}
    ]
  return (
    <Card>
        <CardContent>
            <Typography variant='h5' gutterBottom>Startup-Mentor Connections</Typography>
            <Box sx={{height:300}}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={connectionsData}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="startup"/>
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="mentors" fill="#1E4A28" name="Mentors"/>
                        <Bar dataKey="hours" fill="#409a55ff" name="Hours"/>
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </CardContent>
    </Card>
  )
}

export default StartupMentorConnections