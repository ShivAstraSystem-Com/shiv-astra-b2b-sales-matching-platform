import NotFoundSection from '@/components/sections/studio/studio1/studio1__not_found';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Page Not Found',
    robots: {
        index: false,
        follow: true,
    }
};

export default function NotFound() {
    return (
        <NotFoundSection />
    );
}
