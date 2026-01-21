import { Box, Card, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const FollowOnFundingSuccess = () => {

    const fundingData = [
        { cohort: "2022", successRate: 45 },
        { cohort: "2023", successRate: 55 },
        { cohort: "2024", successRate: 65 },
        { cohort: "2025", successRate: 80 }
    ]
    return (
        <Grid container spacing={4}>
            {fundingData.map(({ cohort, successRate }) => (
                <Grid size={6}>
                    <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
                        <CardContent>
                            <Typography variant='h6'>YEAR - {cohort}</Typography>
                            <Typography variant='h4' >{successRate}%</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
            <Grid size={12}>
                <Card sx={{ width: '100%', margin: 'auto', my: 5, p: 3 }}>
                    <CardContent>
                        <Typography variant="h5" gutterBottom>
                            Follow On Funding Success
                        </Typography>
                        <Box sx={{ height: 400 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={fundingData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="cohort" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="successRate" fill="#1E4A28" />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>

        </Grid>
    )
}

export default FollowOnFundingSuccess