import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ProfileSetupPage from './pages/ProfileSetupPage'
import CreateProjectPage from './pages/CreateProjectPage'
import TeamRecommendationsPage from './pages/TeamRecommendationsPage'
import TeamDetailsPage from './pages/TeamDetailsPage'
import CandidateReasonPage from './pages/CandidateReasonPage'
import ChoosePathPage from './pages/ChoosePathPage'
import FindTeamsPage from './pages/FindTeamsPage'
import AuthPage from './pages/AuthPage'

export default function App() {
  return <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/auth" element={<AuthPage />} />
    <Route path="/profile-setup" element={<ProfileSetupPage />} />
    <Route path="/choose-path" element={<ChoosePathPage />} />
    <Route path="/create-project" element={<CreateProjectPage />} />
    <Route path="/team-recommendations" element={<TeamRecommendationsPage />} />
    <Route path="/team/:teamId" element={<TeamDetailsPage />} />
    <Route path="/candidate-reason" element={<CandidateReasonPage />} />
    <Route path="/find-teams" element={<FindTeamsPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}
