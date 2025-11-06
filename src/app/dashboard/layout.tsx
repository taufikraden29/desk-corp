'use client';

import { AuthProvider } from '@/contexts/AuthContext';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

// Separate component for the actual dashboard layout logic
function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Companies', path: '/dashboard/companies' },
    { name: 'Divisions', path: '/dashboard/divisions' },
    { name: 'Projects', path: '/dashboard/projects' },
    { name: 'Tasks', path: '/dashboard/tasks' },
    { name: 'Team', path: '/dashboard/team' },
    { name: 'Delegation', path: '/dashboard/delegation' },
    { name: 'Performance', path: '/dashboard/performance' },
    { name: 'Time Tracking', path: '/dashboard/time-tracking' },
    { name: 'Notifications', path: '/dashboard/notifications' },
    { name: 'Profiles', path: '/dashboard/profiles' },
    { name: 'Setup Superadmin', path: '/dashboard/setup-superadmin' },
  ];

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show loading state while authentication is being checked
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Don't render the layout if user is not authenticated
  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 p-4">
        <h1 className="text-xl font-bold mb-6">Task Manager</h1>
        <nav>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link 
                  href={item.path}
                  className={cn(
                    'block p-2 rounded',
                    pathname === item.path 
                      ? 'bg-blue-500 text-white' 
                      : 'hover:bg-gray-200'
                  )}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm p-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              {navItems.find(item => pathname.startsWith(item.path))?.name || 'Dashboard'}
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Admin User</span>
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                A
              </div>
            </div>
          </div>
        </header>
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// Main DashboardLayout component that wraps with AuthProvider
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardLayoutContent>
        {children}
      </DashboardLayoutContent>
    </AuthProvider>
  );
}