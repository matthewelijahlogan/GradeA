import http from "node:http";
import {
  bannerAds,
  boards,
  liveDates,
  meetupVerification,
  men,
  proximityWomen,
  publicThreads,
  rules,
  summary,
  trustScreening
} from "./data/mock.js";

const port = Number.parseInt(process.env.PORT || "10000", 10);
const host = "0.0.0.0";
const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";

const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...corsHeaders
  });
  response.end(JSON.stringify(payload, null, 2));
}

function notFound(response) {
  sendJson(response, 404, {
    error: "not_found"
  });
}

function getMan(id) {
  return men.find((man) => man.id === id);
}

const server = http.createServer((request, response) => {
  if (!request.url) {
    notFound(response);
    return;
  }

  if (request.method === "OPTIONS") {
    response.writeHead(204, corsHeaders);
    response.end();
    return;
  }

  if (request.method !== "GET") {
    sendJson(response, 405, {
      error: "method_not_allowed"
    });
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  const path = url.pathname;

  if (path === "/api/health") {
    sendJson(response, 200, {
      status: "ok",
      service: summary.name
    });
    return;
  }

  if (path === "/api/summary") {
    sendJson(response, 200, summary);
    return;
  }

  if (path === "/api/discover/men") {
    sendJson(response, 200, {
      items: men
    });
    return;
  }

  if (path === "/api/rules") {
    sendJson(response, 200, rules);
    return;
  }

  if (path === "/api/trust/screening") {
    sendJson(response, 200, trustScreening);
    return;
  }

  if (path === "/api/activity/public-threads") {
    sendJson(response, 200, publicThreads);
    return;
  }

  if (path === "/api/live-dates") {
    sendJson(response, 200, liveDates);
    return;
  }

  if (path === "/api/proximity-search/women") {
    sendJson(response, 200, proximityWomen);
    return;
  }

  if (path === "/api/ads/banner") {
    sendJson(response, 200, bannerAds);
    return;
  }

  if (path === "/api/meetups/verification") {
    sendJson(response, 200, meetupVerification);
    return;
  }

  const manDetailMatch = path.match(/^\/api\/discover\/men\/([^/]+)$/);
  if (manDetailMatch) {
    const man = getMan(manDetailMatch[1]);

    if (!man) {
      notFound(response);
      return;
    }

    sendJson(response, 200, man);
    return;
  }

  const boardMatch = path.match(/^\/api\/boards\/([^/]+)$/);
  if (boardMatch) {
    const board = boards[boardMatch[1]];

    if (!board) {
      notFound(response);
      return;
    }

    sendJson(response, 200, board);
    return;
  }

  notFound(response);
});

server.listen(port, host, () => {
  console.log(`GradeA API listening on http://${host}:${port}`);
});
