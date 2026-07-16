import { DurableObject } from "cloudflare:workers";

export interface Env {
  CC01: DurableObjectNamespace;
}

export class CC01Actor extends DurableObject {

  private memory: string[] = [];

  async fetch(request: Request) {

    const url = new URL(request.url);

    if (url.pathname === "/status") {
      return Response.json({
        owner: "sm@weiflycc.net",
        actor: "CC-01",
        status: "ONLINE",
      });
    }

    if (url.pathname === "/memory") {
      this.memory.push(
        `Visited at ${new Date().toISOString()}`
      );

      return Response.json(this.memory);
    }

    return new Response("CC01Actor");
  }
}

export default {
  async fetch(request: Request, env: Env) {

    const id = env.CC01.idFromName("weibao");

    return env.CC01
      .get(id)
      .fetch(request);
  },
};
