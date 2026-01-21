import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { paperData } from '../data'

let StyledPaper = styled(Paper)({
    background: '#1E4A28',
    height: '200px',
    width: '100%',
    color:'white',
    textAlign:'center'
})



const ActiveStartups = () => {
    return (
        <Box >
            <Grid container spacing={4} justifyContent='center'>
            {paperData.map((paper)=>(
                <Grid size={{xs:12,md:4}} key={paper.id}>
                    <StyledPaper elevation={10} sx={{"&:hover":{transform:'scale(1.08)'}}}>
                        <Stack sx={{display:'flex',justifyContent:'space-between'}}>
                            <Typography variant='h5' sx={{p:2}} fontSize='24px'>
                                {paper.headerText}
                            </Typography>
                            <Typography variant='h3' fontWeight={700}>
                                {paper.count}
                            </Typography>
                        </Stack>
                    </StyledPaper>
                </Grid>
            ))}
            </Grid>

        </Box>
    )
}

export default ActiveStartups