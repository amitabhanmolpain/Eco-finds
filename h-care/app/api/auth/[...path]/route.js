import { NextResponse } from 'next/server';

const CANDIDATE_BACKEND_URLS = Array.from(
  new Set(
    [
      process.env.BACKEND_URL,
      process.env.NEXT_PUBLIC_API_URL,
      'http://127.0.0.1:8000',
      'http://localhost:8000',
      'http://backend:8000',
      'http://host.docker.internal:8000',
    ].filter(Boolean)
  )
);

async function forwardRequest(url, request, rawBody) {
  const headers = new Headers();
  const incomingContentType = request.headers.get('content-type');
  const incomingToken = request.headers.get('token');
  const incomingAuth = request.headers.get('authorization');

  if (incomingContentType) headers.set('content-type', incomingContentType);
  if (incomingToken) headers.set('token', incomingToken);
  if (incomingAuth) headers.set('authorization', incomingAuth);

  const init = {
    method: request.method,
    headers,
    cache: 'no-store',
  };

  if (request.method !== 'GET' && request.method !== 'HEAD' && rawBody) {
    init.body = rawBody;
  }

  return fetch(url, init);
}

async function proxy(request, context) {
  try {
    const resolvedParams = await context.params;
    const path = (resolvedParams?.path || []).join('/');
    const errors = [];

    let rawBody = '';
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      rawBody = await request.text();
    }

    for (const base of CANDIDATE_BACKEND_URLS) {
      try {
        const cleanBase = base.replace(/\/+$/, '');
        const url = `${cleanBase}/api/auth/${path}`;
        const response = await forwardRequest(url, request, rawBody);
        const text = await response.text();

        return new NextResponse(text, {
          status: response.status,
          headers: {
            'content-type': response.headers.get('content-type') || 'application/json',
          },
        });
      } catch (e) {
        errors.push(`${base}: ${e?.message || 'request failed'}`);
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to reach backend auth service',
        details: errors,
      },
      { status: 502 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to reach backend auth service' },
      { status: 502 }
    );
  }
}

export async function GET(request, context) {
  return proxy(request, context);
}

export async function POST(request, context) {
  return proxy(request, context);
}

export async function PUT(request, context) {
  return proxy(request, context);
}

export async function PATCH(request, context) {
  return proxy(request, context);
}

export async function DELETE(request, context) {
  return proxy(request, context);
}
