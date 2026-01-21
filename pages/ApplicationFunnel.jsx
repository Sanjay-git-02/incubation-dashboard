import { Box, Paper, Typography } from '@mui/material'
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const ApplicationFunnel = () => {

    const funnelData = [
        {name:"Applicants",value:180},
        {name:"Accepted",value:60},
        {name:"Graduated",value:35}
    ]
  return (
    <Paper elevation={3}>
        <Typography variant='h5' sx={{p:1}}>
            Application Funnel
        </Typography>
        <Box sx={{height:300,p:3}}>
            <ResponsiveContainer height="100%" width="100%">
                <BarChart data={funnelData}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="name"/>
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill='#1E4A28' />
                </BarChart>
            </ResponsiveContainer>
        </Box>
    </Paper>
  )
}

export default ApplicationFunnel