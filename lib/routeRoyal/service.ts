import { SyncResponse, WebhookPayload } from '../../types/routeRoyal';
import crypto from 'crypto';

const API_URL = process.env.ROUTE_ROYAL_API_URL || 'https://api.routeroyal.com/api/v1';

export class RouteRoyalService {
  /**
   * Step A: User Login & Context Sync (The "On-Demand" Sync)
   * Call Route Royal to hydrate the user session using their Supabase token.
   */
  static async getProvisioningStatus(userSupabaseToken: string): Promise<SyncResponse> {
    const response = await fetch(`${API_URL}/users/me/provisioning-status`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${userSupabaseToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch provisioning status: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Create a user from auth if not provisioned (implied by logic in doc)
   * "If provisioned: false, call POST /users/create-from-auth to initialize them."
   */
  static async createFromAuth(userSupabaseToken: string): Promise<void> {
    const response = await fetch(`${API_URL}/users/create-from-auth`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${userSupabaseToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to create user from auth: ${response.statusText}`);
    }
  }

  /**
   * Step B: Verify Webhook Signature
   */
  static verifyWebhookSignature(payload: string, signature: string): boolean {
    const secret = process.env.ROUTE_ROYAL_WEBHOOK_SECRET;
    if (!secret) {
      console.error('ROUTE_ROYAL_WEBHOOK_SECRET is not set');
      return false;
    }

    const hash = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');

    return hash === signature;
  }
}

