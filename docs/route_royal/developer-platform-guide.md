# Route Royal Developer Platform Guide

## Overview

Route Royal serves as the central **Identity and Infrastructure Platform** for the ecosystem. Whether you are building a first-party tool (like Q or Black Ink) or a third-party integration, you must integrate with Route Royal to ensure consistent user identity, organisation management, and security.

This guide outlines the "Hub and Spoke" integration pattern.

---

## 1. Integration Architecture

Route Royal acts as the **Source of Truth** for:
- **Identity:** Users and Auth (via Supabase + Route Royal Profile)
- **Tenancy:** Organisations, Roles, and Permissions
- **Events:** Real-time system changes (Webhooks)

Your application ("The Spoke") connects to Route Royal ("The Hub") to synchronize this state.

### The "Shared Identity" Model
Users do not "sign up" for your app separately. They sign in with their **Route Royal Identity**.
1.  **AuthN (Authentication):** User logs in via Supabase (Shared Project).
2.  **AuthZ (Authorization):** Your app asks Route Royal: *"Who is this user, and what Org are they in?"*

---

## 2. Getting Started: Application Credentials

To communicate with Route Royal's backend APIs, your application needs its own identity.

**Note:** Do NOT use a personal User API Key for your backend system. Use **Application Credentials**.

1.  Register your Application in the Route Royal Admin Console.
2.  You will receive:
    -   `Client ID`: Public identifier for your app (e.g., `app_black_ink`).
    -   `Client Secret`: Private key for signing requests. **Keep this safe.**

---

## 3. Integration Workflow

### Step A: User Login & Context Sync (The "On-Demand" Sync)

When a user logs into your application frontend:

1.  **Frontend:** Authenticate with Supabase. Receive `access_token`.
2.  **Backend:** Send this token to your API.
3.  **Your Backend:** Call Route Royal to hydrate the user session.

**Request:**
```http
GET https://api.routeroyal.com/api/v1/users/me/provisioning-status
Authorization: Bearer <USER_SUPABASE_TOKEN>
```

**Response:**
```json
{
  "provisioned": true,
  "userId": "user_123...",
  "organisations": [
    { "id": "org_abc...", "name": "Acme Corp", "role": "ADMIN" }
  ]
}
```

**Logic:**
-   If `provisioned: false`, call `POST /users/create-from-auth` to initialize them.
-   Use the `organisations` list to determine which Tenant the user is currently accessing.

### Step B: Real-Time Synchronization (Webhooks)

To keep your local database in sync without constant polling, subscribe to Route Royal Webhooks.

**1. Configure Webhook Endpoint**
Expose an endpoint in your API (e.g., `POST /api/webhooks/route-royal`).

**2. Subscribe to Events**
Use your **Application Credentials** to register a subscription.

**Events:**
-   `user.created`: New user registered.
-   `user.updated`: Profile changes (name, email).
-   `organisation.updated`: Tenant details change.
-   `role.assigned`: User permissions change.

**3. Verify Payloads**
Route Royal signs every request. Verify the `X-RouteRoyal-Signature` header using your **Webhook Secret**.

```javascript
// Node.js Example
const signature = req.headers['x-routeroyal-signature'];
const hash = crypto.createHmac('sha256', WEBHOOK_SECRET).update(JSON.stringify(body)).digest('hex');
if (hash !== signature) throw new Error('Invalid Signature');
```

---

## 4. API Reference

### System API (Machine-to-Machine)
*Requires `Client ID` / `Client Secret`*

-   `POST /api/v1/auth/token`: Exchange credentials for a System Access Token.
-   `POST /api/v1/webhooks`: Register a new webhook subscription.

### User API (On-Behalf-Of)
*Requires User `Bearer Token`*

-   `GET /api/v1/users/me`: Get full profile.
-   `GET /api/v1/organisations`: List accessible tenants.

---

## 5. Best Practices

1.  **Standardize IDs:** Store the Route Royal `Organisation ID` (CUID) as your local `Tenant ID`. Do not generate your own random UUIDs for tenants.
2.  **Lazy Provisioning:** If a webhook fails, your "On-Demand Sync" (Step A) will catch the missing user next time they log in. This provides redundancy.
3.  **Least Privilege:** Only request the scopes your application truly needs.
