import { SignedIn } from '@clerk/nextjs';
import { redirect } from 'next/navigation';
import AdminLayout from '@/components/admin/admin-layout';

export default function AdminLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SignedIn>
      <AdminLayout>{children}</AdminLayout>
    </SignedIn>
  );
}