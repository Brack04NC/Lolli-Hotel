import { Readable } from 'node:stream';
import { handleEnquiry } from '../server/enquiry.mjs';

export async function handleEnquiryNode(request, response, env = process.env) {
  try {
    const protocol = request.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
    const url = new URL(request.url, `${protocol}://${request.headers.host}`);
    const body = ['GET', 'HEAD'].includes(request.method) ? undefined : Readable.toWeb(request);
    const incoming = new Request(url, { method: request.method, headers: request.headers, body, duplex: 'half' });
    const result = await handleEnquiry(incoming, env);
    response.writeHead(result.status, Object.fromEntries(result.headers));
    response.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    response.writeHead(500, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify({ accepted: false, error: 'server' }));
  }
}
