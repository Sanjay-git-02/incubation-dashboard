import { Box, Card, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const ActiveStartupsAfterGraduation = () => {

    const activeStartups = [
        { cohort: "2022", active: 60 },
        { cohort: "2023", active: 55 },
        { cohort: "2024", active: 70},
        { cohort: "2025", active: 85 }
    ]
    return (
        <Grid container spacing={4}>
            {activeStartups.map(({ cohort, active }) => (
                <Grid size={6}>
                    <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
                        <CardContent>
                            <Typography variant='h6'>YEAR - {cohort}</Typography>
                            <Typography variant='h4' >{active}%</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
            <Grid size={12}>
                <Card sx={{ width: '100%', margin: 'auto', my: 5 }}>
                    <CardContent>
                        <Typography variant="h5">
                            Active Startups After Graduation
                        </Typography>
                        <Box sx={{ height: 400 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={activeStartups}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="cohort" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="active" stroke="#1E4A28" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    )
}

export default ActiveStartupsAfterGraduation