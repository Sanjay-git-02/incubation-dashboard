import { Box, Card, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const GraduationFunding = () => {

    const cohortData = [
        {cohort:"2022",graduationRate:58,fundingRate:65},
        {cohort:"2023",graduationRate:68,fundingRate:75},
        {cohort:"2024",graduationRate:78,fundingRate:80},
        {cohort:"2025",graduationRate:85,fundingRate:85},
    ]
  return (
    <Grid container spacing={4}>
        <Grid size={6}>
            <Card>
                <CardContent>
                    <Typography variant='h6'>Graduation Rate</Typography>
                    <Typography variant='h4'>75%</Typography>
                </CardContent>
            </Card>
        </Grid>
        <Grid size={6}>
            <Card>
                <CardContent>
                    <Typography variant='h6'>Funding Rate</Typography>
                    <Typography variant='h4'>65%</Typography>
                </CardContent>
            </Card>
        </Grid>

        <Grid size={12}>
            <Card>
                <CardContent>
                    <Typography variant='h5'>Graduation vs Funding Rate by Cohort Data</Typography>
                    <Box sx={{height:300}}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={cohortData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="cohort" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="graduationRate" fill='#1E4A28' name="Graduation Rate (%)"/>
                                <Bar dataKey="fundingRate" fill='#82ca9d' name="Funding Rate (%)"/>
                            </BarChart>
                        </ResponsiveContainer>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
    </Grid>
  )
}

export default GraduationFunding