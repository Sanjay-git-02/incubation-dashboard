import { Card, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'

const TotalFunds = () => {

    return (
        <Grid container spacing={4}>
            <Grid size={4}>
                <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.08)'}}}>
                    <CardContent>
                        <Typography variant='h6' sx={{ my: 2 }}>Total Funds Allocated</Typography>
                        <Typography variant='h4'>$ 1,000,000</Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={4}>
                <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.08)'}}}>
                    <CardContent>
                        <Typography variant='h6' sx={{ my: 2 }}>Funds Utilized</Typography>
                        <Typography variant='h4'>$ 600,000</Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={4}>
                <Card sx={{background:'#1E4A28',color:'white',"&:hover":{transform:'scale(1.08)'}}}>
                    <CardContent>
                        <Typography variant='h6' sx={{ my: 2 }}>Remaining Capital</Typography>
                        <Typography variant='h4'>$ 400,000</Typography>
                    </CardContent>
                </Card>
            </Grid>

        </Grid>
    )
}

export default TotalFunds