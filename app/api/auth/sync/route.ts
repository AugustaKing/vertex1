import { NextRequest, NextResponse } from 'next/server';
import { RouteRoyalService } from '@/lib/routeRoyal/service';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    // Verify the session first using our Supabase client
    // This ensures the caller is actually authenticated with our Supabase instance
    const supabase = await createClient();
    
    // We can either get the session from the cookie (preferred for security)
    // or accept the access_token in the body if the client prefers explicit passing.
    // The guide says "Frontend: Authenticate... Receive access_token. Backend: Send this token to your API."
    // So we will look for the Authorization header or body.
    
    // Let's try to get the session from the cookie first as it's standard Supabase/Next.js
    const { data: { session } } = await supabase.auth.getSession();
    
    let accessToken = session?.access_token;

    // If no cookie session, check Authorization header
    if (!accessToken) {
      const authHeader = request.headers.get('Authorization');
      if (authHeader?.startsWith('Bearer ')) {
        accessToken = authHeader.substring(7);
      }
    }

    if (!accessToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Call Route Royal to get provisioning status
    let status = await RouteRoyalService.getProvisioningStatus(accessToken);

    // If not provisioned, create the user
    if (!status.provisioned) {
      console.log('User not provisioned in Route Royal. Creating...');
      await RouteRoyalService.createFromAuth(accessToken);
      // Fetch status again
      status = await RouteRoyalService.getProvisioningStatus(accessToken);
    }

    // Here you would typically update your local session or cookies with the Organisation ID
    // e.g., setting a cookie for the active tenant

    return NextResponse.json(status);
  } catch (error) {
    console.error('Sync error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

