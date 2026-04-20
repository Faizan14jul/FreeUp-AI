'use client';
import { useEffect } from 'react';

export default function VisitorTracker() {
  useEffect(() => {
    // Har page load par visitor track karein
    fetch('/api/track', { 
      method: 'POST',
      cache: 'no-store'
    }).catch(() => {});
  }, []);
  
  return null; // Ye component kuch render nahi karega, bas track karega
}