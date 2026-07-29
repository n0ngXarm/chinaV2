# Cloudflare DNS Setup for nongmodels.com

## Cloudflare Credentials
- **Zone ID**: 40f914205c8f1fc3deb9f60f63a808b6
- **Account ID**: c23604b20b685cd37f19a9590830f6b1

## DNS Configuration Options

### Option 1: Subdomain-based Routing (Recommended)

Create A records for each surface:

| Subdomain | Type | Name | Content | Proxy |
|-----------|------|------|---------|-------|
| Central Hub | A | central | YOUR_SERVER_IP | Proxied (orange cloud) |
| Group 1 | A | group1 | YOUR_SERVER_IP | Proxied (orange cloud) |
| Group 2 | A | group2 | YOUR_SERVER_IP | Proxied (orange cloud) |
| Group 3 | A | group3 | YOUR_SERVER_IP | Proxied (orange cloud) |
| Group 4 | A | group4 | YOUR_SERVER_IP | Proxied (orange cloud) |
| Group 5 | A | group5 | YOUR_SERVER_IP | Proxied (orange cloud) |

**Access URLs**:
- `http://central.nongmodels.com` → Port 8101
- `http://group1.nongmodels.com` → Port 8102
- `http://group2.nongmodels.com` → Port 8103
- `http://group3.nongmodels.com` → Port 8104
- `http://group4.nongmodels.com` → Port 8105
- `http://group5.nongmodels.com` → Port 8106

### Option 2: Path-based Routing with Cloudflare Workers

Use Cloudflare Workers to route paths to different ports:

```javascript
// Cloudflare Worker script
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    
    let targetPort = '8101'; // Default to Central
    
    if (path.startsWith('/group1')) targetPort = '8102';
    else if (path.startsWith('/group2')) targetPort = '8103';
    else if (path.startsWith('/group3')) targetPort = '8104';
    else if (path.startsWith('/group4')) targetPort = '8105';
    else if (path.startsWith('/group5')) targetPort = '8106';
    
    const targetUrl = `http://YOUR_SERVER_IP:${targetPort}${path}${url.search}`;
    
    return fetch(targetUrl, request);
  }
}
```

**Access URLs**:
- `http://nongmodels.com/central` → Port 8101
- `http://nongmodels.com/group1` → Port 8102
- etc.

## SSL/TLS Configuration

1. Go to SSL/TLS → Overview
2. Set encryption mode to **Full** or **Full (strict)**
3. Enable **Always Use HTTPS**
4. Enable **Automatic HTTPS Rewrites**

## Page Rules (Optional)

Create page rules for redirects:

| Pattern | Setting | Value |
|---------|---------|-------|
| `nongmodels.com` | Forwarding URL | `https://central.nongmodels.com` |

## API Token Setup

To use Cloudflare API programmatically:

1. Go to https://dash.cloudflare.com/profile/api-tokens
2. Click "Create Token"
3. Use template "Edit zone DNS"
4. Set permissions:
   - Zone - DNS - Edit
   - Zone - Zone - Read
5. Set zone resources to include your zone
6. Copy the token and add to `.env.cloudflare`

## Testing DNS Propagation

```bash
# Check DNS records
dig central.nongmodels.com
dig group1.nongmodels.com

# Check SSL certificate
openssl s_client -connect central.nongmodels.com:443
```

## Firewall Rules (Optional)

Add firewall rules to protect your application:

1. Go to Security → WAF → Custom rules
2. Create rules to block:
   - Known malicious IPs
   - SQL injection attempts
   - XSS attempts
