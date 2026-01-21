import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const SatisfactionScore = () => {

    const satisfactionData = [
        {name:"Satisfied",value:70},
        {name:"Neutral",value:40},
        {name:"Unsatisfied",value:10},
    ];

    const COLORS = ['#1E4A28', '#82ca9d', '#FF8042'];


  return (
    <Card >
        <CardContent>
            <Typography variant='h5'>
                Satisfaction Score (NPS)
            </Typography>
            <Box sx={{height:300}}>
                <ResponsiveContainer height="100%" width="100%">
                    <PieChart>
                        <Pie data={satisfactionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                            {satisfactionData.map((data,index)=>(
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </Box>
        </CardContent>
    </Card>
  )
}

export default SatisfactionScore