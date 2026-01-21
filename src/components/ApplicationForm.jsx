import { Box } from '@mui/material'
import React from 'react'
import ApplicantDetails from '../../pages/form/ApplicantDetails'
import CentreTypes from '../../pages/form/CentreTypes'


const ApplicationForm = () => {
  return (
    <Box>
       <ApplicantDetails />
       <CentreTypes /> 
    </Box>
  )
}

export default ApplicationForm