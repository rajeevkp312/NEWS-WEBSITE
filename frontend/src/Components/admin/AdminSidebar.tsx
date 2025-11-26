import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  FolderOpen, 
  Users, 
  Star, 
  Megaphone,
  Video,
  MessageCircle,
  PlusCircle,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/admin/dashboard',
    },
    {
      title: 'Posts',
      icon: FileText,
      path: '/admin/posts',
      subItems: [
        { title: 'All Posts', path: '/admin/posts' },
        { title: 'Create New', path: '/admin/posts/new' },
      ]
    },
    {
      title: 'Categories',
      icon: FolderOpen,
      path: '/admin/categories',
    },
    {
      title: 'Comments',
      icon: MessageSquare,
      path: '/admin/comments',
    },
    {
      title: 'Users',
      icon: Users,
      path: '/admin/users',
    },
    {
      title: 'Reviews',
      icon: Star,
      path: '/admin/reviews',
    },
    {
      title: 'Feedback',
      icon: MessageCircle,
      path: '/admin/feedback',
    },
    {
      title: 'News Ticker',
      icon: Megaphone,
      path: '/admin/newsticker',
    },
    {
      title: 'Videos',
      icon: Video,
      path: '/admin/videos',
    },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <aside className="w-64 bg-card text-foreground min-h-full flex flex-col border-r border-border">
      {/* Admin Brand */}
      <div className="p-6 border-b border-border">
        <Link to="/admin/dashboard" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Admin Panel</h1>
            <p className="text-xs text-muted-foreground">Content Management</p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-border bg-secondary/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-sm font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <div key={item.path}>
            <Link
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive(item.path)
                  ? 'bg-primary text-primary-foreground shadow'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.title}</span>
            </Link>
            {item.subItems && isActive(item.path) && (
              <div className="ml-12 mt-1 space-y-1">
                {item.subItems.map((subItem) => (
                  <Link
                    key={subItem.path}
                    to={subItem.path}
                    className={`block px-4 py-2 text-sm rounded-lg transition-all ${
                      location.pathname === subItem.path
                        ? 'text-foreground bg-muted'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {subItem.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Link
          to="/admin/posts/new"
          className="flex items-center justify-center space-x-2 w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-lg transition-all shadow"
        >
          <PlusCircle className="h-5 w-5" />
          <span className="font-medium">New Post</span>
        </Link>
        <Link
          to="/"
          className="flex items-center justify-center space-x-2 w-full bg-muted hover:bg-muted/80 text-foreground px-4 py-2 rounded-lg transition-all text-sm"
        >
          View Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center space-x-2 w-full bg-destructive/10 hover:bg-destructive/20 text-destructive px-4 py-2 rounded-lg transition-all text-sm"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
