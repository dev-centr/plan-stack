import http from "node:http";

/** Send schedule rows to the interagent-coordinator database. The plan title is created once there; later calls update the wait only. */
export function scheduleMirror(base, plan) {
  if (!base || !plan) return;
  let url;
  try {
    url = new URL("/api/queue/mirror", base);
  } catch {
    return;
  }
  const payload = JSON.stringify({
    boardId: plan.id,
    title: plan.title,
    harnessId: plan.harnessId,
    sessionId: plan.sessionId,
    phases: (plan.phases || []).map((phase, position) => ({
      id: phase.id,
      planNodeId: phase.planNodeId || phase.id,
      title: phase.title,
      position,
      estimatedWaitMs: phase.estimatedWaitMs || 0,
      status: phase.status,
      waitHubId: phase.waitHubId || "",
      dependsOn: phase.dependsOn || [],
    })),
  });
  const req = http.request(
    {
      protocol: url.protocol,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(payload),
      },
      timeout: 400,
    },
    (res) => {
      res.resume();
    }
  );
  req.on("error", () => {});
  req.on("timeout", () => req.destroy());
  req.end(payload);
}
