import React from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import {Funnel, FunnelChart, LabelList} from 'recharts'


const stages = [
  {stage:'Ideation',count:25},
  {stage:'Prototype',count:15},
  {stage:'Growth',count:20},
  {stage:'Scale-up',count:20},
  {stage:'Exit',count:10},
];

const StageDistribution = () => {
  return (
    <Paper elevation={3}>
      <Typography variant='h5' gutterBottom>
          Stage Distribution
      </Typography>
      <Box display="flex" justifyContent="center" width="100%">
        <FunnelChart width={400} height={500}>
          <Funnel
              dataKey="count"
              data={stages}
              isAnimationActive
              fill="#1E4A28"
          >
            <LabelList 
            position="center"
            fill='#fff'
            stroke='none'
            dataKey="stage"
            />
          </Funnel>
        </FunnelChart> 
      </Box>
    </Paper>
  )
}

export default StageDistribution