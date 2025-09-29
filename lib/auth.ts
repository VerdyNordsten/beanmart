import { currentUser, auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

// Get the current user's profile from the database
// In a real implementation, this would query your Supabase database
export async function getCurrentUser(): Promise<{ user_id: string; full_name?: string; role: 'customer' | 'admin'; created_at?: string } | null> {
  const user = await currentUser();
  
  if (!user) {
    return null;
  }

  // In a real implementation, you would fetch the user's profile from your database
  // This is a simplified mock based on the tech spec
  return {
    user_id: user.id,
    full_name: user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.emailAddresses[0]?.emailAddress,
    role: 'customer', // In a real app, this would come from your database
  };
}

// Check if the current user is an admin
export async function isAdmin() {
  const user = await getCurrentUser();
  return user?.role === 'admin';
}

// Redirect to sign-in if not authenticated
export async function requireAuth() {
  const user = await currentUser();
  if (!user) {
    redirect('/sign-in');
  }
  return user;
}

// Redirect to dashboard if already authenticated
export async function redirectIfAuth(path = '/admin') {
  const user = await currentUser();
  if (user) {
    redirect(path);
  }
}

// Protect admin routes
export async function requireAdmin() {
  await requireAuth();
  
  const user = await getCurrentUser();
  if (user?.role !== 'admin') {
    redirect('/');
  }
  
  return user;
}