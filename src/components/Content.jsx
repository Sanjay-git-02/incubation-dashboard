import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import { useState } from 'react';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import StarBorder from '@mui/icons-material/StarBorder';
import PeopleIcon from '@mui/icons-material/People';
import BusinessIcon from '@mui/icons-material/Business';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useNavigate } from 'react-router-dom';
import BarChartIcon from '@mui/icons-material/BarChart';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import { Divider, styled, Typography } from '@mui/material';


const Content = () => {

    const [open, setOpen] = useState(false);
    const [open2, setOpen2] = useState(false);
    const [open3, setOpen3] = useState(false);
    const [open4, setOpen4] = useState(false);
    const [open5, setOpen5] = useState(false);


    const handleClick = () => {
        setOpen(!open);
    };

    const handleMentorNetwork = () => {
        setOpen2(!open2);
    }

    const CustomListItemIcon = styled(ListItemIcon)(({theme})=>({
        color:'white'
    }))

    const navigate = useNavigate();

    return (

        <Box sx={{ minHeight: '100vh', top: 0, background: '#1E4A28', color: 'white',boxShadow:'none' }} >
            <nav aria-label="secondary mailbox folders" style={{ position: 'sticky' }}>
                <List>
                    <ListItem disablePadding>
                        <ListItemButton>
                            <Typography variant='h6'>Incubation Center</Typography>
                        </ListItemButton>
                    </ListItem>
                    <Divider sx={{mt:'7px'}} />
            <ListItem disablePadding >
                <ListItemButton onClick={() => navigate("/application")} >
                    <CustomListItemIcon>
                        <InsertDriveFileIcon />
                    </CustomListItemIcon>
                    <ListItemText primary="Application Form" />
                </ListItemButton>
            </ListItem>
            <ListItemButton onClick={handleClick}>
                <CustomListItemIcon>
                    <BusinessIcon />
                </CustomListItemIcon>
                <ListItemText primary="Portfolio Companies" />
                {open ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate("/portfolio/startups")}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Active Startups" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/portfolio/distribution')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Stage Distribution" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/portfolio/revgrowth')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Revenue Growth" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/portfolio/revtrends')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Revenue Trends" />
                    </ListItemButton>
                </List>
            </Collapse>
            <ListItemButton onClick={handleMentorNetwork}>
                <CustomListItemIcon>
                    <PeopleIcon />
                </CustomListItemIcon>
                <ListItemText primary="Mentor Network" />
                {open2 ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open2} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/mentor/network')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Mentor Network Management" />
                    </ListItemButton>

                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/mentor/list')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Expertise Areas" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/mentor/engagement')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Mentor HeatMap" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/mentor/connections')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Startup-Mentor Connections" />
                    </ListItemButton>
                </List>
            </Collapse>
            <ListItemButton onClick={() => setOpen3(!open3)}>
                <CustomListItemIcon>
                    <TrendingUpIcon />
                </CustomListItemIcon>
                <ListItemText primary="Program Effectiveness Metrics" />
                {open3 ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open3} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/metrics/performance')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Startup Performance Metrics" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/metrics/funnel')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Application Funnel" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/metrics/score')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Satisfaction Score (NPS)" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/metrics/graduation')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Graduation and Funding Rate" />
                    </ListItemButton>
                </List>
            </Collapse>
            <ListItemButton onClick={() => setOpen4(!open4)}>
                <CustomListItemIcon>
                    <BarChartIcon />
                </CustomListItemIcon>
                <ListItemText primary="Funds Utilization Tracker" />
                {open4 ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open4} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/funding/totalfunds')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Total Funds Allocated" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/funding/utilized')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Funds Utilized" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/funding/burnrate')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Burn Rate per Startup" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/funding/remaining')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Remaining Capital" />
                    </ListItemButton>
                </List>
            </Collapse>
            <ListItemButton onClick={() => setOpen5(!open5)}>
                <CustomListItemIcon>
                    <AnalyticsIcon />
                </CustomListItemIcon>
                <ListItemText primary="Success Rate Analytics" />
                {open5 ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open5} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/success/funding')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Follow-on Funding Success" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/success/active')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Active Startups After Graduation" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/success/exits')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Exit Outcomes" />
                    </ListItemButton>
                    <ListItemButton sx={{ pl: 4 }} onClick={() => navigate('/success/cohort')}>
                        <CustomListItemIcon>
                            <StarBorder />
                        </CustomListItemIcon>
                        <ListItemText primary="Cohort Comparison" />
                    </ListItemButton>
                </List>
            </Collapse>
        </List>
            </nav >
        </Box >









    )
}

export default Content;