import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import React from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

const ExitOutcomes = () => {

    const exitData = [
        { name: "IPO", value: 5 },
        { name: "Acquistion", value: 12 },
        { name: "Still Active", value: 40 },
    ]

    const COLORS = ['#1E4A28', '#82ca9d', '#ffc658'];

    return (
        <Grid container spacing={4}>
            {exitData.map(({ name, value }) => (
                <Grid size={4}>
                    <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
                        <CardContent sx={{textAlign:'center',gap:2}}>
                            <Typography variant='h6'>{name}</Typography>
                            <Typography variant='h4'>{value}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
            <Grid size={12}>
                <Card>
                    <CardContent>
                        <Typography variant='h6'>Exit Outcomes</Typography>
                        <Box sx={{ height: 400 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={exitData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label
                                    >
                                        {exitData.map((data, index) => (
                                            <Cell key={`cell-${index + 1}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>

    )
}

            export default ExitOutcomes