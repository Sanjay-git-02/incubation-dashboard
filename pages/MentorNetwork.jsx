import { Box, Grid, Paper, Typography } from '@mui/material';
import React from 'react'
import StageDistribution from './StageDistribution';

const MentorNetwork = () => {

    const mentorKPIs = [
        {label:"Active Mentors",value:42},
        {label:"Engagement Hours",value:"12hrs/mo"},
        {label:"Diversity Index",value:"75%"},
        {label:"Retention Rate",value:"85%"},
        {label:"Satisfaction Score",value:"4.6/5"}
    ];


    function KpiGrid({title,data}){
        return(
            <Paper elevation={3}>
                <Typography variant='h5' gutterBottom>
                    {title}
                </Typography>
                <Grid container spacing={3}>
                    {data.map((kpi,index)=>(
                        <Grid size={{xs:6,sm:4,md:2}} key={index}>
                            <Box textAlign="center" sx={{p:2,borderRadius:2,bgcolor:'#f5f5f5'}}>
                                <Typography variant='subtitle1' color='text.secondary'>
                                    {kpi.label}
                                </Typography>
                                <Typography variant='h6' color='success'>
                                    {kpi.value}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Paper>
        )
    }
  return (
    <Box>
        <Grid container spacing={3}>
            <Grid size={12}>
                <KpiGrid title="Mentor Network Management" data={mentorKPIs}/>
            </Grid>
            <Grid size={12}>
                <StageDistribution />
            </Grid>
        </Grid>
    </Box>
  )
}

export default MentorNetwork