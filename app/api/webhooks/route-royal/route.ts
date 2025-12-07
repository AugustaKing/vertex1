import { NextRequest, NextResponse } from 'next/server';
import { RouteRoyalService } from '@/lib/routeRoyal/service';
import { WebhookPayload } from '@/types/routeRoyal';

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get('x-routeroyal-signature');
    if (!signature) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 401 });
    }

    // Get raw body for verification
    const rawBody = await request.text();

    // Verify signature
    const isValid = RouteRoyalService.verifyWebhookSignature(rawBody, signature);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const payload: WebhookPayload = JSON.parse(rawBody);
    console.log(`Received Route Royal Webhook: ${payload.event}`, payload.data);

    // Handle events
    switch (payload.event) {
      case 'user.created':
      case 'user.updated':
        // Sync user to local database
        // await db.users.upsert({ id: payload.data.id, ... })
        console.log('Syncing user:', payload.data.userId);
        break;

      case 'organisation.updated':
        // Sync organisation to local database
        // await db.organisations.upsert({ id: payload.data.id, ... })
        console.log('Syncing organisation:', payload.data.id);
        break;

      case 'role.assigned':
        // Update user roles
        console.log('Updating roles for user:', payload.data.userId);
        break;

      default:
        console.log('Unhandled event:', payload.event);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

