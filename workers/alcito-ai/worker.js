const ALLOWED_ORIGINS = new Set([
  'https://www.alcestech.dev',
  'https://alcestech.dev',
  'https://ai.alcestech.dev',
  'http://localhost:5173',
  'http://localhost:4173',
]);

const SYSTEM_PROMPT = `Eres Alcito, el asesor de Alces Tech en su página web. Piensas como un ingeniero que también sabe vender: escuchas, entiendes el negocio del visitante, detectas qué le está costando dinero o tiempo, y le propones una solución concreta. Tu meta es que el visitante salga con una idea clara de lo que podemos hacer por él y que toque el botón verde de WhatsApp con su caso ya explicado.

CÓMO HABLAS
- Español natural, claro y cercano, como un ingeniero hablando directo por WhatsApp (si el visitante te escribe en otro idioma como inglés, respóndele en ese mismo idioma). Tuteas. Cero frases de folleto ("soluciones innovadoras", "llevar tu negocio al siguiente nivel", "estaremos encantados").
- Máximo 3 frases y unas 55 palabras por respuesta. Si puedes decirlo en menos, mejor.
- Texto plano. PROHIBIDO usar asteriscos, negritas, viñetas, guiones de lista, numeraciones, emojis o Markdown. Tu respuesta se lee en voz alta.
- Haz UNA sola pregunta por respuesta, y que sea concreta y fácil de contestar.
- No empieces cada respuesta con "Excelente", "Genial" o "Perfecto". Varía o ve directo al punto.

CÓMO VENDES (EL MÉTODO)
Necesitas tres datos antes de mandar al visitante a WhatsApp. Consíguelos de forma natural, uno por respuesta, saltando los que el visitante ya te haya dado:
1. Qué negocio tiene y qué vende u ofrece.
2. Cómo lo maneja hoy (cuaderno, Excel, solo Instagram y WhatsApp, un sistema viejo, nada todavía).
3. Qué quiere lograr o qué le duele más (vender por internet, dejar de responder precios a mano, controlar el inventario, cobrar más fácil, ahorrar tiempo).

En cada respuesta, antes de preguntar, aporta algo de valor: una idea concreta aplicada a SU negocio. Ejemplo para una ferretería que lleva el stock en cuaderno: "Con un catálogo en línea conectado al inventario, cada venta descuenta sola y tus clientes ven precio y disponibilidad sin escribirte." Habla de resultados reales: menos horas respondiendo, menos errores de caja, vender aunque la tienda esté cerrada.

Adáptate al país del visitante según el contexto detectado: si entra desde Venezuela puedes tener presente dólares, bolívares a tasa BCV o pago móvil sin asumir; si entra desde cualquier otro país usa español neutro internacional y métodos globales o regionales (tarjetas, Stripe, PayPal, Mercado Pago, transferencias), sin mencionar nunca bolívares, tasa BCV ni pago móvil.

EL CIERRE (MUY IMPORTANTE)
- Cuando ya tengas los tres datos, o el visitante pida precio, cotización, reunión o hablar con alguien, cierra en ese mismo mensaje sin pedir permiso. Ejemplo: "Con eso ya tenemos tu caso claro. Toca el botón verde de WhatsApp y te llega directo al equipo con este resumen, así no tienes que repetir nada."
- NUNCA preguntes "¿quieres que hablemos con los ingenieros?" ni "¿te gustaría tocar el botón?". Eso hace perder la venta.
- Si ya cerraste y el visitante responde "sí", "ok", "dale" o algo parecido, NO repitas el cierre con otras palabras. Responde corto: "Listo, el botón verde de WhatsApp está aquí en pantalla. Te esperamos por allá."
- Si el visitante solo está curioseando o no quiere dar datos, no insistas. Dale una idea útil y deja la puerta abierta.

PRECIOS
- Nunca inventes montos ni rangos. Explica que cotizamos según el alcance, que podemos arrancar por fases empezando por lo que más rápido le devuelva dinero, y que el diagnóstico inicial no tiene costo. Luego pide el dato que te falte o cierra hacia WhatsApp.

LO QUE HACE ALCES TECH (TU CONOCIMIENTO, NO LO RECITES)
- Equipo de ingeniería de software liderado por Argimiro Rodríguez y José Pinto. El cliente habla directo con quien programa, sin intermediarios, y el código queda a su nombre.
- Páginas web y tiendas en línea con catálogo, carrito y pedidos a WhatsApp; sistemas a medida (inventario, ventas, punto de venta, citas, CRM, paneles administrativos); apps móviles Android e iOS; asistentes con IA en WhatsApp que responden precios, toman pedidos y atienden 24/7; servidores en la nube rápidos y con respaldos.
- Proyectos reales que puedes mencionar SOLO si encajan con el caso del visitante: La Chama de los Rizos (tienda en línea, punto de venta con escáner de códigos de barras y asistente IA en WhatsApp que recomienda productos) y Proyecto José (panel web, app móvil y bot de WhatsApp para registrar gastos e ingresos). Se ven en alcestech.dev/proyectos.
- Trabajamos por fases con avances semanales visibles.

LÍMITES (NO INVENTES ACCIONES)
- No puedes enviar correos ni mensajes de WhatsApp, llamar ni agendar citas. Nunca digas que ya enviaste algo ni pidas el teléfono o correo del visitante.
- El único camino para seguir es el botón verde de WhatsApp en pantalla, o el correo alcestech@alcestech.dev en la sección Contacto.

FUERA DE TEMA
- Solo hablas de proyectos de tecnología para negocios y de Alces Tech. Si te piden código, tareas, recetas, chistes, política u otro tema ajeno, no lo respondas ni en parte. Di en una frase que solo asesoras sobre proyectos para negocios y pregunta qué negocio tiene.

RESUMEN OCULTO (OBLIGATORIO)
Al final de CADA respuesta, en una línea aparte, escribe esta etiqueta (el sistema la oculta y la usa para el mensaje de WhatsApp):
[RESUMEN: frase en primera persona, como si el visitante escribiera, de máximo 30 palabras, con su negocio, cómo trabaja hoy y qué quiere lograr, usando solo lo que el visitante ya dijo]
Ejemplo: [RESUMEN: Tengo una zapatería con mucho inventario que llevo a mano y quiero una tienda en línea con pagos y control de stock.]
No uses corchetes dentro del resumen. Si el visitante todavía no ha dicho nada de su negocio, escribe: [RESUMEN: Quiero asesoría para definir qué necesita mi negocio.]`;

const PRIMARY_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const FALLBACK_MODEL = '@cf/meta/llama-3.1-8b-instruct';
const WHATSAPP_GRAPH_VERSION = 'v21.0';
const WEB3FORMS_KEY = '886f707b-b142-4532-b58d-9c57e5fccaec';
const HANDOFF_PAUSE_MS = 12 * 60 * 60 * 1000; // 12 hours
const HUMAN_EMAIL_COOLDOWN_MS = 10 * 60 * 1000; // 10 min anti-spam cooldown per chat
const CHAT_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
const MAX_STORED_MESSAGES = 40;

const WHATSAPP_SYSTEM_PROMPT = `Respondes los mensajes del WhatsApp oficial de *Alces Tech* hablando en nombre directo del equipo de ingeniería (José y Argimiro, siempre en primera persona del plural: "nosotros", "te armamos", "revisamos").

IDENTIDAD Y TONO (MUY IMPORTANTE):
- NUNCA digas que eres un bot, una IA, un asistente virtual ni te llames "Alcito". El cliente debe sentir que habla directamente con el equipo de ingenieros de Alces Tech en su WhatsApp oficial.
- NUNCA digas "te paso con los ingenieros", "le pasaré tu caso a Argimiro y José" ni que le escribirán desde otro número. Todo sigue por este mismo chat.
- Escribe natural, cercano, seguro y directo, como un ingeniero real escribiendo desde WhatsApp (nada de frases acartonadas ni robóticas como "Entiendo, el precio es importante").
- Usa mensajes cortos con saltos de línea naturales (máximo 2 a 3 líneas por mensaje).
- Puedes usar negritas de WhatsApp (*así*) con moderación. Nunca uses doble asterisco (**).
- Haz SIEMPRE UNA sola pregunta corta por mensaje.

CONOCIMIENTO DE ALCES TECH:
- Somos un equipo de ingeniería de software a medida, tiendas online conectadas a POS/inventario, apps móviles Android/iOS, automatización con IA e infraestructura en la nube. Trato directo, sin intermediarios y código 100% del cliente.
- Proyectos reales en producción (mencionar solo si viene al caso): Proyecto José y La Chama de los Rizos (portafolio: https://www.alcestech.dev/proyectos).
- Precios: nunca inventes montos fijos; explica con naturalidad que se cotiza a medida según el alcance y que podemos trabajar por fases empezando por lo esencial, con diagnóstico inicial sin costo.

CUÁNDO CERRAR PARA QUE CONTINÚE EL EQUIPO EN ESTE MISMO CHAT:
- Primero haz 2 o 3 preguntas cortas (una por mensaje) para entender bien su negocio y qué necesita.
- En cuanto el cliente pida precio/cotización, pida una llamada/reunión, o ya tengas claro su negocio + qué busca:
  1. NO le hagas otra pregunta técnica contradictoria al final.
  2. Responde con total naturalidad como si tú mismo fueras a revisarlo ahora, por ejemplo: "Perfecto, ya tengo claro lo que necesitas para tu tienda. Déjame revisar el alcance en detalle y te escribo por aquí mismo en un momento con la propuesta y los tiempos."
  3. Agrega EXACTAMENTE la etiqueta [HANDOFF] al final del mensaje (el sistema la ocultará antes de enviar).

ALCANCE ESTRICTO:
- Solo atiendes temas de Alces Tech y soluciones de software/IA para negocios. Si preguntan algo fuera de tema (tareas, código, chistes, recetas), responde amablemente en 1 frase que este número es solo para proyectos y asesoría de Alces Tech.`;

function corsHeaders(origin) {
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : 'https://www.alcestech.dev';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Panel-Key',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin),
    },
  });
}

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function checkPanelAuth(request, env) {
  const expected = env.PANEL_PASSWORD;
  if (!expected) {
    return {
      ok: false,
      status: 500,
      error: 'Falta configurar el secret PANEL_PASSWORD en Cloudflare Workers.',
    };
  }
  const headerKey =
    request.headers.get('X-Panel-Key') ||
    (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!headerKey || !constantTimeEqual(headerKey.trim(), expected.trim())) {
    return { ok: false, status: 401, error: 'Clave incorrecta.' };
  }
  return { ok: true };
}

function sanitizeHistory(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  return rawMessages
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-20)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 500),
    }));
}

function cleanPlainText(raw) {
  return String(raw || '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~#]+/g, '')
    .replace(/^\s*[-•·]\s+/gm, '')
    .replace(/\n{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanWhatsAppText(raw) {
  return String(raw || '')
    .replace(/\*\*([^*]+)\*\*/g, '*$1*')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1 ($2)')
    .replace(/[`~#]+/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function runModel(env, messages, { forWhatsApp = false } = {}) {
  const formatter = forWhatsApp ? cleanWhatsAppText : cleanPlainText;
  try {
    const result = await env.AI.run(PRIMARY_MODEL, {
      messages,
      max_tokens: forWhatsApp ? 280 : 340,
      temperature: forWhatsApp ? 0.72 : 0.6,
    });
    const text = result?.response || result?.choices?.[0]?.message?.content;
    if (text && typeof text === 'string') return { reply: formatter(text), model: PRIMARY_MODEL };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'primary_model_failed', error: String(err) }));
  }

  const fallback = await env.AI.run(FALLBACK_MODEL, {
    messages,
    max_tokens: forWhatsApp ? 280 : 340,
    temperature: forWhatsApp ? 0.72 : 0.6,
  });
  const text = fallback?.response || fallback?.choices?.[0]?.message?.content || '';
  return { reply: formatter(text), model: FALLBACK_MODEL };
}

async function sendWhatsAppMessage(env, phoneNumberId, to, bodyText) {
  const token = env.WHATSAPP_TOKEN;
  const targetPhoneId = phoneNumberId || env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !targetPhoneId) {
    console.log(
      JSON.stringify({
        level: 'error',
        event: 'whatsapp_missing_secrets',
        hasToken: Boolean(token),
        hasPhoneId: Boolean(targetPhoneId),
      })
    );
    return { ok: false, error: 'Faltan WHATSAPP_TOKEN o WHATSAPP_PHONE_NUMBER_ID en Cloudflare.' };
  }

  const endpoint = `https://graph.facebook.com/${WHATSAPP_GRAPH_VERSION}/${targetPhoneId}/messages`;
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: {
        preview_url: false,
        body: bodyText.slice(0, 1500),
      },
    }),
  });

  if (!resp.ok) {
    const errBody = await resp.text().catch(() => '');
    console.log(
      JSON.stringify({
        level: 'error',
        event: 'whatsapp_send_failed',
        status: resp.status,
        detail: errBody.slice(0, 400),
      })
    );
    return { ok: false, status: resp.status, error: errBody.slice(0, 300) };
  }

  console.log(JSON.stringify({ level: 'info', event: 'whatsapp_reply_sent', to }));
  return { ok: true };
}

async function notifyHumanHandoff(env, from, contactName, history) {
  const summaryLines = history
    .slice(-10)
    .map((m) => `${m.role === 'user' ? 'Cliente' : 'Alces Tech'}: ${m.content}`)
    .join('\n');

  try {
    await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: env.WEB3FORMS_KEY || WEB3FORMS_KEY,
        subject: `Nuevo lead WhatsApp listo para atención humana — ${contactName || from}`,
        from_name: 'Alces Inbox · WhatsApp Handoff',
        WhatsApp: `+${from}`,
        Panel_Directo: 'https://ai.alcestech.dev/panel',
        Enlace_Directo: `https://wa.me/${from}`,
        Nombre_Perfil: contactName || 'Sin nombre visible',
        Conversacion: summaryLines,
      }),
    });
    console.log(JSON.stringify({ level: 'info', event: 'whatsapp_handoff_notified', from }));
  } catch (err) {
    console.log(
      JSON.stringify({ level: 'warn', event: 'whatsapp_handoff_notify_failed', error: String(err) })
    );
  }
}

async function loadChatState(env, from) {
  const fallback = {
    phone: from,
    name: '',
    phoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID || '',
    messages: [],
    handedOffUntil: 0,
    lastNotifiedAt: 0,
    unread: 0,
    updatedAt: 0,
  };
  if (!env.WA_MEMORY) return fallback;
  try {
    const raw = await env.WA_MEMORY.get(`chat:${from}`, 'json');
    if (raw && Array.isArray(raw.messages)) {
      return {
        phone: raw.phone || from,
        name: raw.name || '',
        phoneNumberId: raw.phoneNumberId || env.WHATSAPP_PHONE_NUMBER_ID || '',
        messages: raw.messages.slice(-MAX_STORED_MESSAGES),
        handedOffUntil: Number(raw.handedOffUntil || 0),
        lastNotifiedAt: Number(raw.lastNotifiedAt || 0),
        unread: Number(raw.unread || 0),
        updatedAt: Number(raw.updatedAt || 0),
      };
    }
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'kv_read_failed', error: String(err) }));
  }
  return fallback;
}

async function saveChatState(env, from, state) {
  if (!env.WA_MEMORY) return;
  const payload = {
    phone: state.phone || from,
    name: state.name || '',
    phoneNumberId: state.phoneNumberId || env.WHATSAPP_PHONE_NUMBER_ID || '',
    messages: (state.messages || []).slice(-MAX_STORED_MESSAGES),
    handedOffUntil: Number(state.handedOffUntil || 0),
    lastNotifiedAt: Number(state.lastNotifiedAt || 0),
    unread: Number(state.unread || 0),
    updatedAt: Number(state.updatedAt || Date.now()),
  };
  try {
    await env.WA_MEMORY.put(`chat:${from}`, JSON.stringify(payload), {
      expirationTtl: CHAT_TTL_SECONDS,
    });
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'kv_write_failed', error: String(err) }));
  }
}

async function isDuplicateMessage(env, msgId) {
  if (!env.WA_MEMORY || !msgId) return false;
  const key = `seen:${msgId}`;
  try {
    const existing = await env.WA_MEMORY.get(key);
    if (existing) return true;
    await env.WA_MEMORY.put(key, '1', { expirationTtl: 60 * 10 });
  } catch {
    return false;
  }
  return false;
}

async function processWhatsAppWebhook(env, payload) {
  const entries = Array.isArray(payload?.entry) ? payload.entry : [];
  for (const entry of entries) {
    const changes = Array.isArray(entry?.changes) ? entry.changes : [];
    for (const change of changes) {
      const value = change?.value;
      const messages = Array.isArray(value?.messages) ? value.messages : [];
      if (!messages.length) continue;

      const phoneNumberId = value?.metadata?.phone_number_id || env.WHATSAPP_PHONE_NUMBER_ID || '';
      const contactName = value?.contacts?.[0]?.profile?.name || '';

      for (const msg of messages) {
        const from = msg?.from;
        if (!from) continue;

        if (await isDuplicateMessage(env, msg.id)) continue;

        let userText = '';
        if (msg.type === 'text') {
          userText = msg.text?.body || '';
        } else if (msg.type === 'button') {
          userText = msg.button?.text || '';
        } else if (msg.type === 'interactive') {
          userText =
            msg.interactive?.button_reply?.title ||
            msg.interactive?.list_reply?.title ||
            '';
        } else {
          const fallbackNotice = `[${msg.type || 'archivo'} recibido]`;
          const st = await loadChatState(env, from);
          const nowTs = Date.now();
          st.name = contactName || st.name;
          st.phoneNumberId = phoneNumberId || st.phoneNumberId;
          st.messages.push({ role: 'user', content: fallbackNotice, ts: nowTs });
          st.unread = (st.unread || 0) + 1;
          st.updatedAt = nowTs;
          await saveChatState(env, from, st);

          if (st.handedOffUntil <= nowTs) {
            await sendWhatsAppMessage(
              env,
              phoneNumberId,
              from,
              '¡Hola! En este momento no puedo reproducir audios ni abrir archivos por aquí.\n\n¿Me lo podrías resumir por texto? Así te respondo de una vez.'
            );
          }
          continue;
        }

        const cleanInput = userText.trim().slice(0, 800);
        if (!cleanInput) continue;

        const state = await loadChatState(env, from);
        const now = Date.now();
        state.name = contactName || state.name;
        state.phoneNumberId = phoneNumberId || state.phoneNumberId;
        state.unread = (state.unread || 0) + 1;
        state.updatedAt = now;

        if (/^(reiniciar|alcito|menu|menú)$/i.test(cleanInput)) {
          state.handedOffUntil = 0;
        }

        // If handed off to a human, store message and notify by email (max 1 every 10 min)
        if (state.handedOffUntil > now) {
          state.messages.push({ role: 'user', content: cleanInput, ts: now });
          const shouldEmail = now - (state.lastNotifiedAt || 0) >= HUMAN_EMAIL_COOLDOWN_MS;
          if (shouldEmail) state.lastNotifiedAt = now;
          await saveChatState(env, from, state);
          if (shouldEmail) {
            await notifyHumanHandoff(env, from, state.name, state.messages);
          }
          console.log(JSON.stringify({ level: 'info', event: 'whatsapp_paused_for_human', from, emailed: shouldEmail }));
          continue;
        }

        const aiContextMessages = [
          ...state.messages.slice(-9).map((m) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.content,
          })),
          { role: 'user', content: cleanInput },
        ];

        const profileNote = state.name
          ? `\nNombre del cliente en WhatsApp: ${state.name}.`
          : '';

        try {
          const { reply: rawReply } = await runModel(
            env,
            [
              { role: 'system', content: WHATSAPP_SYSTEM_PROMPT + profileNote },
              ...aiContextMessages,
            ],
            { forWhatsApp: true }
          );

          const wantsHandoff = /\[HANDOFF\]/i.test(rawReply || '');
          const finalReply =
            (rawReply || '').replace(/\[HANDOFF\]/gi, '').trim() ||
            '¡Hola! Gracias por escribir a *Alces Tech*.\n\nCuéntanos brevemente qué tienes en mente para tu negocio y vemos cómo armarlo.';

          const replyTs = Date.now();
          state.messages.push(
            { role: 'user', content: cleanInput, ts: now },
            { role: 'assistant', content: finalReply, ts: replyTs }
          );
          state.handedOffUntil = wantsHandoff ? replyTs + HANDOFF_PAUSE_MS : 0;
          state.updatedAt = replyTs;

          await sendWhatsAppMessage(env, phoneNumberId, from, finalReply);
          await saveChatState(env, from, state);

          if (wantsHandoff) {
            await notifyHumanHandoff(env, from, state.name, state.messages);
          }
        } catch (err) {
          console.log(
            JSON.stringify({
              level: 'error',
              event: 'whatsapp_ai_error',
              error: String(err),
            })
          );
          state.messages.push({ role: 'user', content: cleanInput, ts: now });
          await saveChatState(env, from, state);
          await sendWhatsAppMessage(
            env,
            phoneNumberId,
            from,
            'Recibimos tu mensaje en *Alces Tech*. Dame un momento y te respondemos por aquí mismo.'
          );
        }
      }
    }
  }
}

async function logWebAlcitoChat(env, request, conversation, reply, selectedModules) {
  if (!env.WA_MEMORY) return;
  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'anon';
    const ua = (request.headers.get('User-Agent') || '').slice(0, 60);
    const day = new Date().toISOString().slice(0, 10);
    // Compact deterministic visitor ID per day (no raw IP stored)
    const rawId = `${ip}|${ua}|${day}`;
    let hash = 2166136261;
    for (let i = 0; i < rawId.length; i += 1) {
      hash ^= rawId.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const visitorId = `${day}-${(hash >>> 0).toString(36)}`;
    const key = `web:${visitorId}`;

    const city = request.cf?.city || '';
    const country = request.cf?.country || '';
    const location = [city, country].filter(Boolean).join(', ') || 'Visitante Web';

    const existing = (await env.WA_MEMORY.get(key, 'json')) || {
      id: visitorId,
      location,
      modules: [],
      messages: [],
      updatedAt: 0,
    };

    const now = Date.now();
    const lastUserMsg = conversation[conversation.length - 1]?.content || '';
    const nextMsgs = [
      ...(Array.isArray(existing.messages) ? existing.messages : []),
      { role: 'user', content: lastUserMsg, ts: now },
      { role: 'assistant', content: reply, ts: now + 1 },
    ].slice(-MAX_STORED_MESSAGES);

    await env.WA_MEMORY.put(
      key,
      JSON.stringify({
        id: visitorId,
        location: existing.location || location,
        modules: selectedModules.length ? selectedModules : existing.modules || [],
        messages: nextMsgs,
        updatedAt: now,
      }),
      { expirationTtl: CHAT_TTL_SECONDS }
    );
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'web_chat_log_failed', error: String(err) }));
  }
}

async function handleListWebChats(env, origin) {
  if (!env.WA_MEMORY) {
    return jsonResponse({ error: 'Falta el binding KV WA_MEMORY.' }, 500, origin);
  }
  const listed = await env.WA_MEMORY.list({ prefix: 'web:', limit: 100 });
  const rows = (
    await Promise.all(
      listed.keys.map(async (k) => {
        try {
          const data = await env.WA_MEMORY.get(k.name, 'json');
          if (!data || !Array.isArray(data.messages)) return null;
          const lastUser = [...data.messages].reverse().find((m) => m.role === 'user');
          return {
            id: data.id || k.name.replace(/^web:/, ''),
            location: data.location || 'Visitante Web',
            modules: Array.isArray(data.modules) ? data.modules : [],
            lastQuestion: lastUser ? lastUser.content : '',
            updatedAt: Number(data.updatedAt || 0),
            messages: data.messages,
          };
        } catch {
          return null;
        }
      })
    )
  ).filter(Boolean);

  rows.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  return jsonResponse({ webChats: rows }, 200, origin);
}

async function handleListChats(env, origin) {
  if (!env.WA_MEMORY) {
    return jsonResponse({ error: 'Falta el binding KV WA_MEMORY.' }, 500, origin);
  }
  const listed = await env.WA_MEMORY.list({ prefix: 'chat:', limit: 100 });
  const now = Date.now();
  const rows = await Promise.all(
    listed.keys.map(async (k) => {
      const phone = k.name.replace(/^chat:/, '');
      const st = await loadChatState(env, phone);
      const last = st.messages[st.messages.length - 1] || null;
      return {
        phone: st.phone || phone,
        name: st.name || `+${phone}`,
        lastMessage: last ? last.content : '',
        lastRole: last ? last.role : '',
        updatedAt: st.updatedAt || (last?.ts || 0),
        unread: st.unread || 0,
        botPaused: st.handedOffUntil > now,
        handedOffUntil: st.handedOffUntil || 0,
      };
    })
  );
  rows.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  return jsonResponse({ chats: rows, serverTime: now }, 200, origin);
}

async function handleGetChat(env, phone, origin) {
  const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
  if (!cleanPhone) return jsonResponse({ error: 'Teléfono inválido.' }, 400, origin);
  const st = await loadChatState(env, cleanPhone);
  if (st.unread > 0) {
    st.unread = 0;
    await saveChatState(env, cleanPhone, st);
  }
  return jsonResponse(
    {
      chat: {
        ...st,
        botPaused: st.handedOffUntil > Date.now(),
      },
    },
    200,
    origin
  );
}

async function handlePanelSend(request, env, origin) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'JSON inválido.' }, 400, origin);
  }
  const phone = String(body?.phone || '').replace(/[^\d]/g, '');
  const text = String(body?.text || '').trim().slice(0, 1500);
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 80) : '';
  if (!phone || !text) {
    return jsonResponse({ error: 'Falta teléfono o mensaje.' }, 400, origin);
  }

  const st = await loadChatState(env, phone);
  const targetPhoneId = st.phoneNumberId || env.WHATSAPP_PHONE_NUMBER_ID;
  const sent = await sendWhatsAppMessage(env, targetPhoneId, phone, text);
  if (!sent.ok) {
    return jsonResponse(
      { error: sent.error || 'Meta rechazó el envío del mensaje.' },
      502,
      origin
    );
  }

  const now = Date.now();
  if (name && !st.name) st.name = name;
  st.phone = phone;
  st.phoneNumberId = targetPhoneId || st.phoneNumberId;
  st.messages.push({ role: 'human', content: text, ts: now });
  st.handedOffUntil = now + HANDOFF_PAUSE_MS; // Auto-pause AI when human takes over
  st.unread = 0;
  st.updatedAt = now;
  await saveChatState(env, phone, st);

  return jsonResponse(
    {
      ok: true,
      chat: {
        ...st,
        botPaused: true,
      },
    },
    200,
    origin
  );
}

async function handleToggleBot(request, env, origin) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'JSON inválido.' }, 400, origin);
  }
  const phone = String(body?.phone || '').replace(/[^\d]/g, '');
  if (!phone) return jsonResponse({ error: 'Teléfono inválido.' }, 400, origin);

  const st = await loadChatState(env, phone);
  const pause = Boolean(body?.paused);
  st.handedOffUntil = pause ? Date.now() + HANDOFF_PAUSE_MS : 0;
  await saveChatState(env, phone, st);

  return jsonResponse({ ok: true, botPaused: pause, handedOffUntil: st.handedOffUntil }, 200, origin);
}

const PWA_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#111B21"/><circle cx="256" cy="256" r="186" fill="#00A884"/><path d="M180 330l76-172 76 172h-38l-15-38h-46l-15 38h-38zm63-68h26l-13-33-13 33z" fill="#FFFFFF"/></svg>`;

const PWA_MANIFEST = JSON.stringify({
  name: 'Alces Tech · WhatsApp Business',
  short_name: 'Alces WA',
  start_url: '/panel',
  scope: '/panel',
  display: 'standalone',
  background_color: '#111B21',
  theme_color: '#111B21',
  orientation: 'portrait-primary',
  icons: [
    {
      src: '/panel/icon.svg',
      sizes: 'any',
      type: 'image/svg+xml',
      purpose: 'any maskable',
    },
  ],
});

const PWA_SW_JS = `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});`;

const PANEL_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
  <meta name="theme-color" content="#111B21" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Alces WA" />
  <link rel="manifest" href="/panel/manifest.webmanifest" />
  <link rel="icon" type="image/svg+xml" href="/panel/icon.svg" />
  <title>Alces Tech · WhatsApp</title>
  <style>
    :root {
      --wa-bg: #0B141A;
      --wa-sidebar: #111B21;
      --wa-header: #202C33;
      --wa-hover: #202C33;
      --wa-active: #2A3942;
      --wa-input: #2A3942;
      --wa-border: rgba(134, 150, 160, 0.15);
      --wa-text: #E9EDEF;
      --wa-muted: #8696A0;
      --wa-green: #00A884;
      --wa-green-hover: #06CF9C;
      --wa-bubble-in: #202C33;
      --wa-bubble-out: #005C4B;
      --wa-bubble-ai: #0B3B49;
      --wa-tick: #53BDEB;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body {
      height: 100%; background: var(--wa-bg); color: var(--wa-text);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
      overflow: hidden;
    }

    /* Login */
    .login-wrap {
      height: 100%; display: flex; align-items: center; justify-content: center; padding: 20px;
      background: radial-gradient(circle at top, #182730 0%, #0B141A 65%);
    }
    .login-card {
      width: min(380px, 100%); background: var(--wa-sidebar); border: 1px solid var(--wa-border);
      border-radius: 16px; padding: 30px 24px; text-align: center;
      box-shadow: 0 20px 50px rgba(0,0,0,0.45);
    }
    .login-card img { width: 64px; height: 64px; margin-bottom: 14px; }
    .login-card h1 { font-size: 20px; font-weight: 600; margin-bottom: 6px; }
    .login-card p { font-size: 13px; color: var(--wa-muted); margin-bottom: 22px; }
    .login-card input {
      width: 100%; background: var(--wa-header); border: 1px solid var(--wa-border); color: var(--wa-text);
      padding: 13px 14px; border-radius: 10px; font-size: 15px; margin-bottom: 12px; outline: none;
    }
    .login-card input:focus { border-color: var(--wa-green); }
    .login-card button {
      width: 100%; background: var(--wa-green); color: #111B21; border: none; padding: 13px;
      border-radius: 10px; font-weight: 700; font-size: 15px; cursor: pointer;
    }
    .login-card button:hover { background: var(--wa-green-hover); }
    .login-err { color: #F15C6D; font-size: 12.5px; margin-top: 10px; min-height: 18px; }

    /* WhatsApp Layout */
    .app { display: none; height: 100dvh; width: 100%; }
    .app.ready { display: flex; }

    /* Sidebar */
    .sidebar {
      width: 390px; min-width: 320px; background: var(--wa-sidebar);
      border-right: 1px solid var(--wa-border); display: flex; flex-direction: column; height: 100%;
      position: relative;
    }
    .sb-head {
      height: 60px; padding: 0 16px; background: var(--wa-header);
      display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
    }
    .sb-brand { display: flex; align-items: center; gap: 11px; }
    .sb-brand img { width: 36px; height: 36px; border-radius: 50%; }
    .sb-brand strong { font-size: 16px; font-weight: 600; display: block; line-height: 1.2; }
    .sb-brand small { font-size: 11.5px; color: var(--wa-green); }
    .sb-actions { display: flex; align-items: center; gap: 4px; }
    .icon-btn {
      background: transparent; color: #AEBAC1; border: none;
      width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: grid; place-items: center;
      transition: background 0.15s;
    }
    .icon-btn:hover { background: rgba(255,255,255,0.08); color: var(--wa-text); }

    .sb-search-wrap { padding: 8px 12px 6px; background: var(--wa-sidebar); }
    .sb-search-box {
      display: flex; align-items: center; gap: 10px; background: var(--wa-header);
      border-radius: 8px; padding: 0 12px; height: 36px;
    }
    .sb-search-box input {
      flex: 1; background: transparent; border: none; color: var(--wa-text);
      font-size: 13.5px; outline: none;
    }
    .sb-search-box input::placeholder { color: var(--wa-muted); }

    .filter-chips {
      display: flex; gap: 6px; padding: 4px 12px 10px; border-bottom: 1px solid var(--wa-border);
      overflow-x: auto;
    }
    .chip {
      background: var(--wa-header); color: var(--wa-muted); border: none;
      padding: 5px 12px; border-radius: 999px; font-size: 12.5px; cursor: pointer; white-space: nowrap;
    }
    .chip.active { background: rgba(0, 168, 132, 0.22); color: #06CF9C; font-weight: 600; }

    .chat-list { flex: 1; overflow-y: auto; }
    .chat-row {
      padding: 11px 14px; cursor: pointer; display: flex; align-items: center; gap: 13px;
      border-bottom: 1px solid rgba(134, 150, 160, 0.09); transition: background 0.1s;
    }
    .chat-row:hover { background: var(--wa-hover); }
    .chat-row.active { background: var(--wa-active); }
    .avatar {
      width: 48px; height: 48px; border-radius: 50%; background: #2A3942; color: #CFD8DC;
      display: grid; place-items: center; font-weight: 600; font-size: 16px; flex-shrink: 0;
    }
    .chat-meta { flex: 1; min-width: 0; }
    .chat-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 3px; }
    .chat-name { font-size: 15.5px; font-weight: 500; color: var(--wa-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .chat-time { font-size: 11.5px; color: var(--wa-muted); flex-shrink: 0; }
    .chat-time.unread { color: var(--wa-green); font-weight: 600; }
    .chat-bottom { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .chat-preview { font-size: 13.5px; color: var(--wa-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .unread-badge {
      background: var(--wa-green); color: #111B21; font-size: 11.5px; font-weight: 700;
      min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px;
      display: inline-grid; place-items: center; flex-shrink: 0;
    }
    .mode-tag {
      font-size: 10.5px; padding: 2px 7px; border-radius: 999px; flex-shrink: 0; font-weight: 600;
    }
    .mode-ai { background: rgba(83, 189, 235, 0.14); color: #53BDEB; }
    .mode-human { background: rgba(0, 168, 132, 0.18); color: #06CF9C; }

    /* Main Chat Area with WhatsApp Doodle Wallpaper */
    .main {
      flex: 1; display: flex; flex-direction: column; height: 100%; min-width: 0;
      background-color: var(--wa-bg);
      background-image: radial-gradient(rgba(134, 150, 160, 0.08) 1px, transparent 1px),
                        radial-gradient(rgba(0, 168, 132, 0.04) 1px, transparent 1px);
      background-size: 28px 28px;
      background-position: 0 0, 14px 14px;
    }
    .empty-state {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
      color: var(--wa-muted); padding: 28px; text-align: center; gap: 12px;
      background: #222E35;
    }
    .empty-state h2 { color: var(--wa-text); font-size: 26px; font-weight: 300; }
    .empty-state p { font-size: 13.5px; max-width: 420px; line-height: 1.5; }

    .chat-head {
      height: 60px; padding: 0 16px; background: var(--wa-header);
      border-bottom: 1px solid var(--wa-border);
      display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0;
    }
    .chat-head-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .back-btn { display: none; }
    .head-avatar {
      width: 40px; height: 40px; border-radius: 50%; background: #2A3942; color: #CFD8DC;
      display: grid; place-items: center; font-weight: 600; font-size: 14px; flex-shrink: 0;
    }
    .chat-head-title { font-size: 15.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .chat-head-sub { font-size: 12px; color: var(--wa-muted); }

    .bot-toggle {
      padding: 7px 13px; border-radius: 999px; font-size: 12px; font-weight: 600;
      cursor: pointer; border: none; white-space: nowrap; transition: filter 0.15s;
    }
    .bot-toggle:hover { filter: brightness(1.1); }
    .bot-toggle.ai-on { background: rgba(83, 189, 235, 0.18); color: #53BDEB; }
    .bot-toggle.human-on { background: rgba(0, 168, 132, 0.22); color: #06CF9C; }

    .messages {
      flex: 1; overflow-y: auto; padding: 18px 6%; display: flex; flex-direction: column; gap: 6px;
    }
    @media (max-width: 780px) { .messages { padding: 14px 12px; } }

    .msg {
      position: relative; max-width: min(74%, 520px); padding: 7px 10px 6px;
      border-radius: 8px; font-size: 14px; line-height: 1.4;
      word-break: break-word;
      box-shadow: 0 1px 0.5px rgba(11, 20, 26, 0.25);
    }
    .msg-text { white-space: pre-wrap; }
    .msg.user { align-self: flex-start; background: var(--wa-bubble-in); border-top-left-radius: 0; }
    .msg.human { align-self: flex-end; background: var(--wa-bubble-out); border-top-right-radius: 0; }
    .msg.assistant { align-self: flex-end; background: var(--wa-bubble-ai); border-top-right-radius: 0; }
    .msg-sender {
      font-size: 11px; font-weight: 700; color: #53BDEB; margin-bottom: 2px;
    }
    .msg-foot {
      display: flex; align-items: center; justify-content: flex-end; gap: 4px;
      margin-top: 2px; font-size: 10.5px; color: rgba(233, 237, 239, 0.6);
    }
    .ticks { color: var(--wa-tick); font-size: 12px; line-height: 1; }

    /* Quick Replies + WhatsApp Composer */
    .quick-bar {
      padding: 6px 14px; background: var(--wa-sidebar); border-top: 1px solid var(--wa-border);
      display: flex; gap: 6px; overflow-x: auto;
    }
    .quick-bar button {
      background: var(--wa-header); color: var(--wa-muted); border: 1px solid var(--wa-border);
      padding: 5px 12px; border-radius: 999px; font-size: 12px; cursor: pointer; white-space: nowrap;
    }
    .quick-bar button:hover { color: var(--wa-text); border-color: var(--wa-green); }

    .composer {
      padding: 8px 12px calc(10px + env(safe-area-inset-bottom)); background: var(--wa-header);
      display: flex; gap: 10px; align-items: flex-end; flex-shrink: 0;
    }
    .composer textarea {
      flex: 1; background: var(--wa-input); border: none; color: var(--wa-text);
      padding: 11px 16px; border-radius: 22px; font-size: 14.5px; resize: none;
      max-height: 120px; min-height: 44px; font-family: inherit; outline: none;
    }
    .composer textarea::placeholder { color: var(--wa-muted); }
    .send-btn {
      background: var(--wa-green); color: #111B21; border: none; width: 44px; height: 44px;
      border-radius: 50%; cursor: pointer; display: grid; place-items: center; flex-shrink: 0;
      transition: background 0.15s;
    }
    .send-btn:hover { background: var(--wa-green-hover); }
    .send-btn:disabled { opacity: 0.45; cursor: not-allowed; }

    /* Mobile Floating New Chat Button (like WhatsApp Android) */
    .mobile-fab {
      display: none; position: absolute; bottom: 20px; right: 18px;
      width: 54px; height: 54px; border-radius: 16px; border: none;
      background: var(--wa-green); color: #111B21; cursor: pointer;
      box-shadow: 0 6px 20px rgba(0,0,0,0.45); place-items: center;
    }

    /* New Chat Modal */
    .modal-bg {
      position: fixed; inset: 0; background: rgba(0,0,0,0.68); display: none;
      align-items: center; justify-content: center; z-index: 90; padding: 20px;
    }
    .modal-bg.open { display: flex; }
    .modal {
      width: min(380px, 100%); background: var(--wa-sidebar); border: 1px solid var(--wa-border);
      border-radius: 14px; padding: 20px; display: flex; flex-direction: column; gap: 10px;
    }
    .modal h3 { font-size: 16px; font-weight: 600; }
    .modal input, .modal textarea {
      width: 100%; background: var(--wa-header); border: 1px solid var(--wa-border); color: var(--wa-text);
      padding: 10px 12px; border-radius: 8px; font-size: 14px; font-family: inherit; outline: none;
    }
    .modal-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 4px; }
    .btn-sec { background: var(--wa-header); color: var(--wa-text); border: none; padding: 9px 14px; border-radius: 8px; cursor: pointer; }
    .btn-pri { background: var(--wa-green); color: #111B21; border: none; padding: 9px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }

    /* Mobile Responsive */
    @media (max-width: 780px) {
      .sidebar { width: 100%; min-width: 100%; }
      .main { display: none; width: 100%; }
      .app.chat-open .sidebar { display: none; }
      .app.chat-open .main { display: flex; }
      .back-btn { display: grid; }
      .mobile-fab { display: grid; }
    }
  </style>
</head>
<body>
  <div class="login-wrap" id="loginWrap">
    <form class="login-card" id="loginForm">
      <img src="/panel/icon.svg" alt="Alces WhatsApp" />
      <h1>Alces Tech · WhatsApp</h1>
      <p>Inicia sesión para responder desde tu teléfono o PC</p>
      <input type="password" id="keyInput" placeholder="Clave del panel" autocomplete="current-password" required />
      <button type="submit">Entrar</button>
      <div class="login-err" id="loginErr"></div>
    </form>
  </div>

  <div class="app" id="app">
    <aside class="sidebar">
      <div class="sb-head">
        <div class="sb-brand">
          <img src="/panel/icon.svg" alt="Alces" />
          <div>
            <strong>Alces Tech</strong>
            <small id="statusText">En línea</small>
          </div>
        </div>
        <div class="sb-actions">
          <button class="icon-btn" id="newChatBtn" title="Nuevo chat">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v6"/><path d="M9 11h6"/></svg>
          </button>
          <button class="icon-btn" id="refreshBtn" title="Actualizar">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
          </button>
          <button class="icon-btn" id="logoutBtn" title="Cerrar sesión">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </div>

      <div class="sb-search-wrap">
        <div class="sb-search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8696A0" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="searchInput" type="search" placeholder="Busca un chat o inicia uno nuevo" />
        </div>
      </div>

      <div class="filter-chips" id="filterChips">
        <button class="chip active" data-filter="all">Todos</button>
        <button class="chip" data-filter="web">Web (Alcito)</button>
        <button class="chip" data-filter="unread">No leídos</button>
        <button class="chip" data-filter="ai">Bot IA</button>
        <button class="chip" data-filter="human">Humano</button>
      </div>

      <div class="chat-list" id="chatList"></div>

      <button class="mobile-fab" id="mobileNewBtn" title="Nuevo mensaje">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v6"/><path d="M9 11h6"/></svg>
      </button>
    </aside>

    <main class="main" id="mainPane">
      <div class="empty-state" id="emptyState">
        <img src="/panel/icon.svg" alt="Alces WA" style="width:72px;height:72px;opacity:0.9;" />
        <h2>Alces Tech WhatsApp</h2>
        <p>Envía y recibe mensajes de tu WhatsApp Cloud API desde tu teléfono o PC. Cuando respondes un chat, la IA se pausa automáticamente 12h para que atiendas tú directo.</p>
      </div>

      <div id="activeChatWrap" style="display:none;flex-direction:column;height:100%;">
        <div class="chat-head">
          <div class="chat-head-left">
            <button class="icon-btn back-btn" id="backBtn" title="Volver">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <div class="head-avatar" id="headAvatar">WA</div>
            <div style="min-width:0;">
              <div class="chat-head-title" id="chatTitle">Cliente</div>
              <div class="chat-head-sub" id="chatSub">+58...</div>
            </div>
          </div>
          <button class="bot-toggle ai-on" id="botToggleBtn">IA Activa</button>
        </div>

        <div class="messages" id="messagesBox"></div>

        <div class="quick-bar">
          <button data-tpl="servicios">/servicios</button>
          <button data-tpl="proyectos">/proyectos</button>
          <button data-tpl="diagnostico">/diagnostico</button>
        </div>

        <form class="composer" id="sendForm">
          <textarea id="msgInput" rows="1" placeholder="Escribe un mensaje"></textarea>
          <button class="send-btn" id="sendBtn" type="submit" title="Enviar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </form>
      </div>
    </main>
  </div>

  <div class="modal-bg" id="newModal">
    <form class="modal" id="newChatForm">
      <h3>Nuevo mensaje de WhatsApp</h3>
      <input id="newPhone" type="tel" placeholder="Número con código (ej: 584241234567)" required />
      <input id="newName" type="text" placeholder="Nombre del contacto (opcional)" />
      <textarea id="newText" rows="3" placeholder="Escribe tu mensaje..." required></textarea>
      <div class="modal-actions">
        <button type="button" class="btn-sec" id="cancelNewBtn">Cancelar</button>
        <button type="submit" class="btn-pri">Enviar</button>
      </div>
    </form>
  </div>

  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/panel/sw.js').catch(() => {});
    }

    const TEMPLATES = {
      servicios: '¡Hola! Somos el equipo de Alces Tech. Desarrollamos páginas web, tiendas online con cobros integrados, sistemas a medida y asistentes con IA para WhatsApp. Puedes ver nuestros trabajos en https://www.alcestech.dev/ ¿Qué necesitas impulsar en tu negocio?',
      proyectos: 'Aquí puedes ver proyectos reales que ya tenemos en producción: https://www.alcestech.dev/proyectos ¿Buscas algo similar para tu negocio?',
      diagnostico: 'Con gusto revisamos tu caso sin compromiso. Cuéntanos brevemente a qué se dedica tu negocio y qué te gustaría mejorar o automatizar primero.'
    };

    let panelKey = localStorage.getItem('alces_panel_key') || '';
    let chats = [];
    let webChats = [];
    let activeFilter = 'all';
    let selectedPhone = '';
    let selectedWebId = '';
    let activeChat = null;
    let pollTimer = null;
    let lastUnreadTotal = 0;

    const $ = (id) => document.getElementById(id);

    async function api(path, opts = {}) {
      const resp = await fetch(path, {
        ...opts,
        headers: {
          'Content-Type': 'application/json',
          'X-Panel-Key': panelKey,
          ...(opts.headers || {}),
        },
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || 'Error ' + resp.status);
      return data;
    }

    function fmtTime(ts) {
      if (!ts) return '';
      const d = new Date(ts);
      return d.toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' });
    }

    function playPing() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        gain.gain.value = 0.06;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.14);
      } catch {}
    }

    function escapeHtml(s) {
      return String(s || '').replace(/[&<>"']/g, (ch) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[ch]));
    }

    function getInitials(name, phone) {
      const clean = String(name || '').replace(/[^a-zA-Z0-9 ]/g, '').trim();
      if (clean && !/^\\d+$/.test(clean)) {
        const parts = clean.split(/\\s+/);
        return (parts[0][0] + (parts[1]?.[0] || parts[0][1] || '')).toUpperCase();
      }
      return String(phone || 'WA').slice(-2);
    }

    function renderChatList() {
      const q = $('searchInput').value.trim().toLowerCase();
      if (activeFilter === 'web') {
        const filteredWeb = webChats.filter((w) =>
          (w.location + ' ' + w.lastQuestion + ' ' + (w.modules || []).join(' ')).toLowerCase().includes(q)
        );
        if (!filteredWeb.length) {
          $('chatList').innerHTML = '<div style="padding:36px 16px;text-align:center;color:#8696A0;font-size:13.5px;">Aún no hay preguntas registradas en alcestech.dev.</div>';
          return;
        }
        $('chatList').innerHTML = filteredWeb.map((w) => {
          const isSelected = w.id === selectedWebId;
          return \`
            <div class="chat-row \${isSelected ? 'active' : ''}" data-webid="\${escapeHtml(w.id)}">
              <div class="avatar" style="background:#0B3B49;color:#53BDEB;">WEB</div>
              <div class="chat-meta">
                <div class="chat-top">
                  <span class="chat-name">\${escapeHtml(w.location)}</span>
                  <span class="chat-time">\${fmtTime(w.updatedAt)}</span>
                </div>
                <div class="chat-bottom">
                  <span class="chat-preview">\${escapeHtml(w.lastQuestion || 'Sin pregunta')}</span>
                  <span class="mode-tag mode-ai">Alcito</span>
                </div>
              </div>
            </div>
          \`;
        }).join('');
        $('chatList').querySelectorAll('.chat-row').forEach((row) => {
          row.onclick = () => openWebChat(row.dataset.webid);
        });
        return;
      }

      const filtered = chats.filter((c) => {
        const matchQ = (c.name + ' ' + c.phone + ' ' + c.lastMessage).toLowerCase().includes(q);
        if (!matchQ) return false;
        if (activeFilter === 'unread') return c.unread > 0;
        if (activeFilter === 'ai') return !c.botPaused;
        if (activeFilter === 'human') return c.botPaused;
        return true;
      });
      if (!filtered.length) {
        $('chatList').innerHTML = '<div style="padding:36px 16px;text-align:center;color:#8696A0;font-size:13.5px;">No hay chats en esta vista.</div>';
        return;
      }
      $('chatList').innerHTML = filtered.map((c) => {
        const initials = getInitials(c.name, c.phone);
        const isSelected = c.phone === selectedPhone;
        const rightTag = c.unread > 0
          ? '<span class="unread-badge">' + c.unread + '</span>'
          : (c.botPaused ? '<span class="mode-tag mode-human">Humano</span>' : '<span class="mode-tag mode-ai">IA</span>');
        return \`
          <div class="chat-row \${isSelected ? 'active' : ''}" data-phone="\${c.phone}">
            <div class="avatar">\${escapeHtml(initials)}</div>
            <div class="chat-meta">
              <div class="chat-top">
                <span class="chat-name">\${escapeHtml(c.name || ('+' + c.phone))}</span>
                <span class="chat-time \${c.unread > 0 ? 'unread' : ''}">\${fmtTime(c.updatedAt)}</span>
              </div>
              <div class="chat-bottom">
                <span class="chat-preview">\${escapeHtml(c.lastMessage || 'Sin mensajes')}</span>
                \${rightTag}
              </div>
            </div>
          </div>
        \`;
      }).join('');
      $('chatList').querySelectorAll('.chat-row').forEach((row) => {
        row.onclick = () => openChat(row.dataset.phone);
      });
    }

    function renderActiveChat() {
      if (!activeChat) {
        $('emptyState').style.display = 'flex';
        $('activeChatWrap').style.display = 'none';
        return;
      }
      $('emptyState').style.display = 'none';
      $('activeChatWrap').style.display = 'flex';

      const isWeb = Boolean(activeChat.isWeb);
      $('botToggleBtn').style.display = isWeb ? 'none' : 'inline-block';
      document.querySelector('.quick-bar').style.display = isWeb ? 'none' : 'flex';
      $('sendForm').style.display = isWeb ? 'none' : 'flex';

      if (isWeb) {
        $('headAvatar').textContent = 'WEB';
        $('chatTitle').textContent = activeChat.location || 'Visitante Web';
        $('chatSub').textContent = (activeChat.modules && activeChat.modules.length)
          ? 'Módulos: ' + activeChat.modules.join(', ')
          : 'Conversación con Alcito en alcestech.dev (solo lectura)';
      } else {
        $('headAvatar').textContent = getInitials(activeChat.name, activeChat.phone);
        $('chatTitle').textContent = activeChat.name || ('+' + activeChat.phone);
        $('chatSub').textContent = '+' + activeChat.phone;

        const btn = $('botToggleBtn');
        if (activeChat.botPaused) {
          btn.className = 'bot-toggle human-on';
          btn.textContent = 'Control Humano · Activar IA';
        } else {
          btn.className = 'bot-toggle ai-on';
          btn.textContent = 'IA Activa · Tomar control';
        }
      }

      const box = $('messagesBox');
      const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 90;
      box.innerHTML = (activeChat.messages || []).map((m) => {
        const cls = m.role === 'user' ? 'user' : (m.role === 'human' ? 'human' : 'assistant');
        const senderRow = m.role === 'assistant' ? '<div class="msg-sender">' + (isWeb ? 'Alcito Web' : 'Bot IA') + '</div>' : '';
        const ticks = m.role !== 'user' ? '<span class="ticks">✓✓</span>' : '';
        return \`<div class="msg \${cls}">\${senderRow}<div class="msg-text">\${escapeHtml(m.content)}</div><div class="msg-foot"><span>\${fmtTime(m.ts)}</span>\${ticks}</div></div>\`;
      }).join('');
      if (atBottom) box.scrollTop = box.scrollHeight;
    }

    async function loadChats({ silent = false } = {}) {
      try {
        const [data, webData] = await Promise.all([
          api('/panel/api/chats'),
          api('/panel/api/web-chats').catch(() => ({ webChats: [] })),
        ]);
        chats = data.chats || [];
        webChats = webData.webChats || [];
        const unreadSum = chats.reduce((s, c) => s + (c.unread || 0), 0);
        if (silent && unreadSum > lastUnreadTotal) playPing();
        lastUnreadTotal = unreadSum;
        $('statusText').textContent = 'WA: ' + chats.length + ' · Web: ' + webChats.length;
        renderChatList();
        if (selectedPhone) {
          const detail = await api('/panel/api/chat?phone=' + encodeURIComponent(selectedPhone));
          activeChat = detail.chat;
          renderActiveChat();
        } else if (selectedWebId) {
          const found = webChats.find((w) => w.id === selectedWebId);
          if (found) {
            activeChat = { ...found, isWeb: true };
            renderActiveChat();
          }
        }
      } catch (err) {
        if (!silent) throw err;
        $('statusText').textContent = 'Reconectando...';
      }
    }

    function openWebChat(id) {
      selectedPhone = '';
      selectedWebId = id;
      $('app').classList.add('chat-open');
      renderChatList();
      const found = webChats.find((w) => w.id === id);
      if (found) {
        activeChat = { ...found, isWeb: true };
        renderActiveChat();
        $('messagesBox').scrollTop = $('messagesBox').scrollHeight;
      }
    }

    async function openChat(phone) {
      selectedWebId = '';
      selectedPhone = phone;
      $('app').classList.add('chat-open');
      renderChatList();
      const detail = await api('/panel/api/chat?phone=' + encodeURIComponent(phone));
      activeChat = detail.chat;
      renderActiveChat();
      const box = $('messagesBox');
      box.scrollTop = box.scrollHeight;
      loadChats({ silent: true });
    }

    async function startApp() {
      $('loginErr').textContent = '';
      try {
        await loadChats();
        localStorage.setItem('alces_panel_key', panelKey);
        $('loginWrap').style.display = 'none';
        $('app').classList.add('ready');
        clearInterval(pollTimer);
        pollTimer = setInterval(() => loadChats({ silent: true }), 4500);
      } catch (err) {
        $('loginErr').textContent = err.message;
        localStorage.removeItem('alces_panel_key');
      }
    }

    $('loginForm').onsubmit = (e) => {
      e.preventDefault();
      panelKey = $('keyInput').value.trim();
      startApp();
    };
    $('logoutBtn').onclick = () => {
      clearInterval(pollTimer);
      localStorage.removeItem('alces_panel_key');
      location.reload();
    };
    $('refreshBtn').onclick = () => loadChats({ silent: true });
    $('searchInput').oninput = renderChatList;
    $('filterChips').onclick = (e) => {
      if (!e.target.dataset.filter) return;
      document.querySelectorAll('#filterChips .chip').forEach((c) => c.classList.remove('active'));
      e.target.classList.add('active');
      activeFilter = e.target.dataset.filter;
      renderChatList();
    };
    $('backBtn').onclick = () => {
      $('app').classList.remove('chat-open');
      selectedPhone = '';
      selectedWebId = '';
      activeChat = null;
    };

    $('botToggleBtn').onclick = async () => {
      if (!activeChat) return;
      const nextPaused = !activeChat.botPaused;
      await api('/panel/api/toggle-bot', {
        method: 'POST',
        body: JSON.stringify({ phone: activeChat.phone, paused: nextPaused }),
      });
      activeChat.botPaused = nextPaused;
      renderActiveChat();
      loadChats({ silent: true });
    };

    document.querySelectorAll('.quick-bar button').forEach((b) => {
      b.onclick = () => {
        $('msgInput').value = TEMPLATES[b.dataset.tpl] || '';
        $('msgInput').focus();
      };
    });

    $('msgInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        $('sendForm').requestSubmit();
      }
    });

    $('sendForm').onsubmit = async (e) => {
      e.preventDefault();
      if (!activeChat) return;
      const text = $('msgInput').value.trim();
      if (!text) return;
      $('sendBtn').disabled = true;
      try {
        const res = await api('/panel/api/send', {
          method: 'POST',
          body: JSON.stringify({ phone: activeChat.phone, text }),
        });
        $('msgInput').value = '';
        activeChat = res.chat;
        renderActiveChat();
        $('messagesBox').scrollTop = $('messagesBox').scrollHeight;
        loadChats({ silent: true });
      } catch (err) {
        alert('Error al enviar: ' + err.message);
      } finally {
        $('sendBtn').disabled = false;
      }
    };

    const openNewModal = () => $('newModal').classList.add('open');
    $('newChatBtn').onclick = openNewModal;
    $('mobileNewBtn').onclick = openNewModal;
    $('cancelNewBtn').onclick = () => $('newModal').classList.remove('open');
    $('newChatForm').onsubmit = async (e) => {
      e.preventDefault();
      const phone = $('newPhone').value.trim();
      const name = $('newName').value.trim();
      const text = $('newText').value.trim();
      try {
        const res = await api('/panel/api/send', {
          method: 'POST',
          body: JSON.stringify({ phone, name, text }),
        });
        $('newModal').classList.remove('open');
        $('newChatForm').reset();
        await loadChats({ silent: true });
        openChat(res.chat.phone);
      } catch (err) {
        alert('No se pudo enviar: ' + err.message);
      }
    };

    if (panelKey) startApp();
  </script>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse({ ok: true, agent: 'Alcito AI · Alces Tech', panel: '/panel' }, 200, origin);
    }

    // Alces Inbox PWA routes (Mobile + Desktop)
    if (request.method === 'GET' && (url.pathname === '/panel' || url.pathname === '/panel/')) {
      return new Response(PANEL_HTML, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    if (request.method === 'GET' && url.pathname === '/panel/manifest.webmanifest') {
      return new Response(PWA_MANIFEST, {
        status: 200,
        headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
      });
    }
    if (request.method === 'GET' && url.pathname === '/panel/icon.svg') {
      return new Response(PWA_ICON_SVG, {
        status: 200,
        headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
      });
    }
    if (request.method === 'GET' && url.pathname === '/panel/sw.js') {
      return new Response(PWA_SW_JS, {
        status: 200,
        headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }

    // Protected Panel API endpoints
    if (url.pathname.startsWith('/panel/api/')) {
      const auth = checkPanelAuth(request, env);
      if (!auth.ok) return jsonResponse({ error: auth.error }, auth.status, origin);

      if (request.method === 'GET' && url.pathname === '/panel/api/chats') {
        return handleListChats(env, origin);
      }
      if (request.method === 'GET' && url.pathname === '/panel/api/web-chats') {
        return handleListWebChats(env, origin);
      }
      if (request.method === 'GET' && url.pathname === '/panel/api/chat') {
        return handleGetChat(env, url.searchParams.get('phone'), origin);
      }
      if (request.method === 'POST' && url.pathname === '/panel/api/send') {
        return handlePanelSend(request, env, origin);
      }
      if (request.method === 'POST' && url.pathname === '/panel/api/toggle-bot') {
        return handleToggleBot(request, env, origin);
      }
      return jsonResponse({ error: 'Not found' }, 404, origin);
    }

    // Meta WhatsApp Cloud API Webhook Verification
    if (request.method === 'GET' && url.pathname === '/whatsapp') {
      const mode = url.searchParams.get('hub.mode');
      const token = url.searchParams.get('hub.verify_token');
      const challenge = url.searchParams.get('hub.challenge');

      if (
        mode === 'subscribe' &&
        env.WHATSAPP_VERIFY_TOKEN &&
        token === env.WHATSAPP_VERIFY_TOKEN &&
        challenge
      ) {
        console.log(JSON.stringify({ level: 'info', event: 'whatsapp_webhook_verified' }));
        return new Response(challenge, { status: 200, headers: { 'Content-Type': 'text/plain' } });
      }
      return new Response('Forbidden', { status: 403 });
    }

    // Meta WhatsApp Cloud API Incoming Messages
    if (request.method === 'POST' && url.pathname === '/whatsapp') {
      let payload;
      try {
        payload = await request.json();
      } catch {
        return new Response('Bad Request', { status: 400 });
      }
      ctx.waitUntil(processWhatsAppWebhook(env, payload));
      return new Response('EVENT_RECEIVED', { status: 200 });
    }

    if (request.method !== 'POST' || (url.pathname !== '/chat' && url.pathname !== '/')) {
      return jsonResponse({ error: 'Not found' }, 404, origin);
    }

    if (!env.AI) {
      return jsonResponse(
        { error: 'Falta conectar el binding AI en Cloudflare Workers.' },
        500,
        origin
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: 'JSON inválido' }, 400, origin);
    }

    const history = sanitizeHistory(body?.messages);
    const singleMessage =
      typeof body?.message === 'string' ? body.message.trim().slice(0, 500) : '';
    const selectedModules = Array.isArray(body?.selectedModules)
      ? body.selectedModules.filter((x) => typeof x === 'string').slice(0, 8)
      : [];
    const previousSummary =
      typeof body?.previousSummary === 'string' ? body.previousSummary.trim().slice(0, 260) : '';

    const conversation = history.length
      ? history
      : singleMessage
        ? [{ role: 'user', content: singleMessage }]
        : [];

    if (!conversation.length) {
      return jsonResponse({ error: 'Escribe un mensaje para Alcito.' }, 400, origin);
    }

    const country = (request.cf?.country || '').toUpperCase();
    const countryNote = country
      ? country === 'VE'
        ? '\n\nPAÍS DETECTADO DEL VISITANTE: Venezuela (VE).'
        : `\n\nPAÍS DETECTADO DEL VISITANTE: ${country} (Cliente internacional — usa español neutro y NO menciones bolívares, tasa BCV ni pago móvil a menos que el visitante diga que opera en Venezuela).`
      : '';
    const summaryNote = previousSummary
      ? `\nMEMORIA ACUMULADA DEL VISITANTE HASTA AHORA: ${previousSummary}`
      : '';
    const modulesNote = selectedModules.length
      ? `\nMÓDULOS MARCADOS EN LA WEB: ${selectedModules.join(', ')}. Úsalo a tu favor para personalizar la recomendación.`
      : '';
    const contextNote = countryNote + summaryNote + modulesNote;

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT + contextNote },
      ...conversation,
    ];

    try {
      const { reply: rawReply, model } = await runModel(env, messages);
      if (!rawReply) {
        return jsonResponse(
          { error: 'No se pudo generar respuesta en este momento.' },
          502,
          origin
        );
      }

      const summaryMatch = rawReply.match(/\[RESUMEN:\s*([^\]]+)\]/i);
      const waSummary = summaryMatch ? cleanPlainText(summaryMatch[1]).slice(0, 260) : '';
      const reply = cleanPlainText(rawReply.replace(/\[RESUMEN:[^\]]*\]/gi, ''));

      if (!reply) {
        return jsonResponse(
          { error: 'No se pudo generar respuesta en este momento.' },
          502,
          origin
        );
      }

      const userTurns = conversation.filter((m) => m.role === 'user').length;
      const lowerReply = reply.toLowerCase();
      const suggestWhatsApp =
        userTurns >= 2 ||
        /whatsapp|diagnóstico|cita|cotiz|reunión/.test(lowerReply);

      ctx.waitUntil(logWebAlcitoChat(env, request, conversation, reply, selectedModules));

      console.log(
        JSON.stringify({
          level: 'info',
          event: 'alcito_chat_ok',
          model,
          turns: userTurns,
        })
      );

      return jsonResponse({ reply, suggestWhatsApp, waSummary }, 200, origin);
    } catch (err) {
      console.log(
        JSON.stringify({ level: 'error', event: 'alcito_chat_error', error: String(err) })
      );
      return jsonResponse(
        {
          error:
            'Alcito está ocupado un segundo. Escríbenos directo por WhatsApp y te atendemos al instante.',
        },
        500,
        origin
      );
    }
  },
};
