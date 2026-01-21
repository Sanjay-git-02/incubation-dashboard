import { Card, CardContent, Typography } from '@mui/material'
import Chart from 'react-apexcharts'

const MentorHeatmap = () => {

    const options = {
        chart:{
            type:'heatmap'
        },
        dataLabels:{
            enabled:false
        },
        colors : ["#1cb340ff"],
        title:{
            text:"Mentor Engagement Heatmap"
        },
        xaxis:{
            categories:["Mon","Tue","Wed","Thu","Fri"]
        }
    }

    const series = [
        {
            name:"Mentor A",
            data:[10,40,50,30,20]
        },
        {
            name:"Mentor B",
            data:[10,40,50,30,20]
        },
        {
            name:"Mentor C",
            data:[10,40,50,30,20]
        }
    ]
  return (
    <Card>
        <CardContent>
            <Typography variant='h5'>
                Mentor Engagement Heatmap
            </Typography>
            <Chart options={options} series={series} type="heatmap" height={350}/>
        </CardContent>
    </Card>
  )
}

export default MentorHeatmap