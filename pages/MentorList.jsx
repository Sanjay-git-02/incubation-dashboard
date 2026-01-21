import { Card, CardContent, Typography } from '@mui/material';
import {DataGrid} from '@mui/x-data-grid'

const MentorList = () => {

    const columns = [
        {field:"id",headerName:"ID",width:70},
        {field:"name",headerName:"Mentor Name",width:200},
        {field:"expertise",headerName:"Expertise",width:200},
        {field:"sessions",headerName:"Sessions",width:130},
        {field:"availability",headerName:"Availability",width:160},
    ];

    const rows = [
        {id:1,name:"Vijay",expertise:"AI/ML",sessions:20,availability:"Sat"},
        {id:2,name:"Ajay",expertise:"Data Science",sessions:30,availability:"Mon-Wed"},
        {id:3,name:"Sujay",expertise:"Web Development",sessions:10,availability:"Mon-Fri"}
    ]


  return (
    <Card >
        <CardContent>
            <Typography variant='h5'>
                Mentor Directory
            </Typography>
            <DataGrid 
                rows={rows}
                columns={columns}
                pageSize={5}
                rowsPerPageOptions={[5]}
                checkboxSelection
            />
        </CardContent>
    </Card>
  )
}

export default MentorList