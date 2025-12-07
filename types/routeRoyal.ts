export interface RouteRoyalUser {
  provisioned: boolean;
  userId: string;
  organisations: RouteRoyalOrganisation[];
}

export interface RouteRoyalOrganisation {
  id: string;
  name: string;
  role: string; // e.g. 'ADMIN', 'MEMBER'
}

export interface WebhookPayload {
  event: 'user.created' | 'user.updated' | 'organisation.updated' | 'role.assigned';
  data: any; // Specific data depends on the event
  timestamp: string;
}

export interface SyncResponse {
  provisioned: boolean;
  userId: string;
  organisations: RouteRoyalOrganisation[];
}

