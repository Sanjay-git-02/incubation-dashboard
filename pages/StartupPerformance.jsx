import { Card, CardContent, Grid, Typography } from '@mui/material';
import React from 'react'

const StartupPerformance = () => {

  const metrics = [
      {title:"Startups Incubated",value:420},
      {title:"Survival Rate",value:"75%"},
      {title:"Funding Raised",value:"$25M"},
      {title:"Jobs Created ",value:1500},
      {title:"Patents Filled",value:35},
      {title:"Avg Incubation Duration",value:"18 months"}
  ];
  
  return (
    <Grid container spacing={3}>
      {metrics.map((metric)=>(
        <Grid size={{xs:12,md:6}}>
          <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.05)'}}}>
            <CardContent>
              <Typography variant='subititle1'>
                {metric.title}
              </Typography>
              <Typography variant='h4'>
                {metric.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default StartupPerformance