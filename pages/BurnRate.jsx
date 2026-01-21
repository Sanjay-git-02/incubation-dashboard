import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const BurnRate = () => {

    const burnrate = [
        {startup:"Startup A",burnRate:20000},
        {startup:"Startup B",burnRate:15000},
        {startup:"Startup C",burnRate:25000},
        {startup:"Startup D",burnRate:10000},
    ]
    return (
        <Card>
            <CardContent>
                <Typography variant='h5'>Burn Rate per Startup</Typography>
                <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={burnrate}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="startup" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="burnRate" fill='#1E4A28' name="Burn Rate ($)" />
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            </CardContent>
        </Card>

    )
}

export default BurnRate