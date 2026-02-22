"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LandingPageLayout from '@/components/LandingPageLayout';

export default function AdminGate() {
    const [isAuthorized, setIsAuthorized] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const auth = localStorage.getItem('nb_admin_auth');
        if (auth === 'true') {
            setIsAuthorized(true);
        } else {
            router.push('/gatekeeper');
        }
    }, [router]);

    if (!isAuthorized) return <div className="min-h-screen bg-[#121212]" />;

    return <LandingPageLayout adminMode={true} />;
}
