import { Box, Card, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const CohortComparison = () => {

    const cohortComparison = [
        {cohort:"2022",funding:45,survival:70,exits:10},
        {cohort:"2023",funding:55,survival:75,exits:12},
        {cohort:"2024",funding:65,survival:80,exits:18},
        {cohort:"2025",funding:80,survival:85,exits:24},
    ]
  return (
    <Grid container spacing={4}>
            {cohortComparison.map(({ cohort,funding,survival,exits}) => (
                <Grid size={12} key={cohort} >
                    <Typography variant='h6'>YEAR - {cohort}</Typography>
                    <Grid container spacing={3}>
                        <Grid size={4}>
                            <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
                                <CardContent>
                                    <Typography variant='h6'>Funding Success</Typography>
                                    <Typography variant='h4' >{funding}%</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid size={4}>
                            <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
                                <CardContent>
                                    <Typography variant='h6'>Survival Rate</Typography>
                                    <Typography variant='h4' >{survival}%</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid size={4}>
                            <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
                                <CardContent>
                                    <Typography variant='h6'>Exit Outcomes</Typography>
                                    <Typography variant='h4' >{exits}%</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        
                    </Grid>
                </Grid>
            ))}
            <Grid size={12}>
                <Card>
                <CardContent>
                    <Typography variant='h5'>Cohort Comparison</Typography>
                    <Box sx={{height:300}}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={cohortComparison}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="cohort" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="funding" fill='#1E4A28' name="Funding Success (%)"/>
                                <Bar dataKey="survival" fill='#82ca9d' name="Survival Rate (%)"/>
                                <Bar dataKey="exits" fill="#ffc658" name="Exit Outcomes (%)"/>
                            </BarChart>
                        </ResponsiveContainer>
                    </Box>
                </CardContent>
            </Card>
            </Grid>
        </Grid>

  )
}

export default CohortComparison