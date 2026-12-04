// Wrangler deploys this entry as a zone-front Worker ahead of the static origin.
import { guardResponse } from './routing-response-guard.js';

export { guardResponse as handleRequest };

export default { fetch(request) { return guardResponse(request); } };
