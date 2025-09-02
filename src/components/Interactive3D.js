import React, { Suspense } from 'react';

// Lazily import the Spline component
const Spline = React.lazy(() => import('@splinetool/react-spline'));

export default function Interactive3D() {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Suspense fallback={<div style={{ color: 'white', textAlign: 'center' }}>Loading 3D...</div>}>
                {/* This is a NEW, simple scene URL for testing.
          It's a basic rotating React logo.
          If this works, the issue is with your original Spline file.
        */}
                <Spline scene="https://prod.spline.design/m0g5i4Ea22o2t3y9/scene.splinecode" />
            </Suspense>
        </div>
    );
}
