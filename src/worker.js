// Worker serves static assets and validates the public age + Turnstile form.
// The destination is returned after successful verification, not rendered in initial HTML.
const BOUNCY_URL = 'https://bouncy.ai/barbellinaaa';
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/verify-turnstile') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', {status:405, headers:{Allow:'POST'}});
      return verifyTurnstile(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
async function verifyTurnstile(request, env) {
  try {
    // Same-origin API; no CORS header needed. Reject cross-site browser POSTs.
    const origin = request.headers.get('Origin');
    const expectedOrigin = new URL(request.url).origin;
    if (origin && origin !== expectedOrigin) return jsonResponse({success:false, message:'Origin not allowed.'},403);
    const body = await request.json();
    if (body.ageConfirmed !== true) return jsonResponse({success:false,message:'Please confirm that you are 18 or older.'},400);
    if (typeof body.token !== 'string' || !body.token || body.token.length > 4096) return jsonResponse({success:false,message:'Please complete the security check.'},400);
    if (!env.TURNSTILE_SECRET_KEY) throw new Error('Turnstile secret is not configured');
    const params = new FormData();
    params.set('secret',env.TURNSTILE_SECRET_KEY);
    params.set('response',body.token);
    const ip=request.headers.get('CF-Connecting-IP');
    if(ip) params.set('remoteip',ip);
    const response=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:params});
    if(!response.ok) throw new Error('Siteverify temporarily unavailable');
    const verification=await response.json();
    const configuredHost=env.TURNSTILE_HOSTNAME;
    if(!verification.success || (configuredHost && verification.hostname !== configuredHost)) {
      return jsonResponse({success:false,message:'Security check failed. Please try again.'},403);
    }
    return jsonResponse({success:true,redirectUrl:BOUNCY_URL});
  } catch(err) {
    console.error('Verification error',err);
    return jsonResponse({success:false,message:'Verification is unavailable. Please try again.'},500);
  }
}
function jsonResponse(body,status=200) {
  return new Response(JSON.stringify(body), {status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
