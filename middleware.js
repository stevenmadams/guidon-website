import { NextResponse } from 'next/server';

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Skip if it's a file request (has extension) or already a page
  if (
    pathname.includes('.') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/missionary') ||
    pathname.startsWith('/location')
  ) {
    return NextResponse.next();
  }
  
  // Extract the slug from the path (e.g., /adams -> adams)
  const slug = pathname.slice(1);
  
  if (!slug) {
    return NextResponse.next();
  }
  
  // Try to load the JSON files
  try {
    const missionariesResponse = await fetch(new URL('/data/missionaries.json', request.url));
    const missionaries = await missionariesResponse.json();
    
    const locationsResponse = await fetch(new URL('/data/locations.json', request.url));
    const locations = await locationsResponse.json();
    
    // Check if slug matches a missionary
    const missionary = missionaries.find(m => m.slug === slug);
    if (missionary) {
      const url = request.nextUrl.clone();
      url.pathname = '/missionary.html';
      url.searchParams.set('slug', slug);
      return NextResponse.rewrite(url);
    }
    
    // Check if slug matches a location
    const location = locations.find(l => l.slug === slug);
    if (location) {
      const url = request.nextUrl.clone();
      url.pathname = '/location.html';
      url.searchParams.set('slug', slug);
      return NextResponse.rewrite(url);
    }
  } catch (error) {
    console.error('Error in middleware:', error);
  }
  
  // If no match, continue normally (will 404)
  return NextResponse.next();
}

export const config = {
  matcher: '/:slug',
};

