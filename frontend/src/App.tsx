import { Routes, Route, Navigate } from 'react-router-dom'
import Index from '@/pages/Index'
import Videos from '@/pages/Videos'
import VideoDetail from '@/pages/VideoDetail'
import Blog from '@/pages/Blog'
import BlogPostDetail from '@/pages/BlogPostDetail'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import Search from '@/pages/Search'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import VerifyEmail from '@/pages/VerifyEmail'
import ForgotPassword from '@/pages/ForgotPassword'
import ResetPassword from '@/pages/ResetPassword'
import ProtectedRoute from '@/Components/ProtectedRoute'
import AdminLogin from '@/pages/admin/AdminLogin'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminPosts from '@/pages/admin/AdminPosts'
import AdminNewPost from '@/pages/admin/AdminNewPost'
import AdminComments from '@/pages/admin/AdminComments'
import AdminCategories from '@/pages/admin/AdminCategories'
import AdminUsers from '@/pages/admin/AdminUsers'
import AdminReviews from '@/pages/admin/AdminReviews'
import AdminNewsTicker from '@/pages/admin/AdminNewsTicker'
import AdminEditPost from '@/pages/admin/AdminEditPost'
import AdminFeedback from '@/pages/admin/AdminFeedback'
import AdminVideos from '@/pages/admin/AdminVideos'
import UserDashboard from '@/pages/user/UserDashboard'
import UserProfile from '@/pages/user/UserProfile'
import WriteReview from '@/pages/user/WriteReview'
import MyReviews from '@/pages/user/MyReviews'
import SendFeedback from '@/pages/user/SendFeedback'
import MyFeedback from '@/pages/user/MyFeedback'
// Removed unused App.css import to avoid unnecessary CSS processing

function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/videos" element={<Videos />} />
      <Route path="/videos/:videoId" element={<VideoDetail />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPostDetail />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/search" element={<Search />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/reviews/new" element={<WriteReview />} />
        <Route path="/reviews/my" element={<MyReviews />} />
        <Route path="/feedback/new" element={<SendFeedback />} />
        <Route path="/feedback/my" element={<MyFeedback />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/posts" element={<AdminPosts />} />
        <Route path="/admin/posts/new" element={<AdminNewPost />} />
        <Route path="/admin/comments" element={<AdminComments />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/reviews" element={<AdminReviews />} />
        <Route path="/admin/newsticker" element={<AdminNewsTicker />} />
        <Route path="/admin/posts/edit/:id" element={<AdminEditPost />} />
        <Route path="/admin/feedback" element={<AdminFeedback />} />
        <Route path="/admin/videos" element={<AdminVideos />} />
      </Route>
    </Routes>
  )
}

export default App
