import { Card, CardContent, Grid, LinearProgress, Typography } from '@mui/material';
import React from 'react'
import TotalFunds from './TotalFunds';

const RemaningCapital = () => {

    const allocated = 1000000;
    const utilized = 600000;
    const remaining = (allocated - utilized);
    const utilizationPercent = (utilized/allocated) * 100;

  return (
    <Grid container spacing={6}>
        <Grid size={12}>
            <TotalFunds />
        </Grid>
        <Grid size={12}>
            <Card>
                <CardContent>
                    <Typography variant='h5'>
                        {utilizationPercent.toFixed(1)}% Utilized - {((100-utilizationPercent).toFixed(1))}% Remaining
                    </Typography>
                    <LinearProgress 
                        variant='determinate'
                        value={utilizationPercent}
                        color='success'
                        sx={{height:10,borderRadius:2,my:2}}
                    />
                </CardContent>
            </Card>
        </Grid>
    </Grid>
  )
}

export default RemaningCapital