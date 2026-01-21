import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const Navbar = () => {
    return (
            <Box sx={{ flexGrow: 1 ,top:0}}>
                <AppBar position="sticky" sx={{background:'#1E4A28',pb:'2px'}}>
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                        >
                            <DashboardIcon />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} >
                            Dashboard
                        </Typography>
                        <Box display="flex" gap={2}>
                            <AccountCircleIcon titleAccess='Profile'/>
                            <ExitToAppIcon titleAccess='Logout'/>
                        </Box>
                    </Toolbar>
                </AppBar>

        </Box>

    )
}

export default Navbar