import React from 'react'
import { Route, Routes} from 'react-router-dom'
import ActiveStartups from '../../pages/ActiveStartups';
import RevenueGrowth from '../../pages/RevenueGrowth';
import RevenueTrends from '../../pages/RevenueTrends';
import StageDistribution from '../../pages/StageDistribution';
import MentorNetwork from '../../pages/MentorNetwork';
import MentorHeatmap from '../../pages/MentorHeatmap';
import MentorList from '../../pages/MentorList';
import StartupPerformance from '../../pages/StartupPerformance';
import ApplicationFunnel from '../../pages/ApplicationFunnel';
import SatisfactionScore from '../../pages/SatisfactionScore';
import GraduationFunding from '../../pages/GraduationFunding';
import StartupMentorConnections from '../../pages/StartupMentorConnections';
import FollowOnFundingSuccess from '../../pages/FollowOnFundingSuccess';
import ActiveStartupsAfterGraduation from '../../pages/ActiveStartupsAfterGraduation';
import ExitOutcomes from '../../pages/ExitOutcomes';
import CohortComparison from '../../pages/CohortComparison';
import TotalFunds from '../../pages/TotalFunds';
import BurnRate from '../../pages/BurnRate';
import FundsUtilized from '../../pages/FundsUtilized';
import RemaningCapital from '../../pages/RemaningCapital';
import ApplicationForm from './ApplicationForm';

const DashRoutes = () => {
    return (
        <Routes>
            <Route path="/application" element={<ApplicationForm />} />

            <Route path="/portfolio/startups" element={<ActiveStartups />} />
            <Route path="/portfolio/distribution" element={<StageDistribution />} />
            <Route path="/portfolio/revgrowth" element={<RevenueGrowth />} />
            <Route path="/portfolio/revtrends" element={<RevenueTrends />} />

            <Route path="/mentor/network" element={<MentorNetwork />} />
            <Route path="/mentor/engagement" element={<MentorHeatmap />} />
            <Route path="/mentor/list" element={<MentorList />} />
            <Route path="/mentor/connections" element={<StartupMentorConnections />} />

            <Route path="/metrics/performance" element={<StartupPerformance />} />
            <Route path="/metrics/funnel" element={<ApplicationFunnel />} />
            <Route path="/metrics/score" element={<SatisfactionScore />} />
            <Route path="/metrics/graduation" element={<GraduationFunding />} />

            <Route path="/funding/totalfunds" element={<TotalFunds />} />
            <Route path="/funding/utilized" element={<FundsUtilized />} />
            <Route path="/funding/burnrate" element={<BurnRate />} />
            <Route path="/funding/remaining" element={<RemaningCapital />} />

            <Route path="/success/funding" element={<FollowOnFundingSuccess />} />
            <Route path="/success/active" element={<ActiveStartupsAfterGraduation />} />
            <Route path="/success/exits" element={<ExitOutcomes />} />
            <Route path="/success/cohort" element={<CohortComparison />} />


        </Routes>
    )
}

export default DashRoutes