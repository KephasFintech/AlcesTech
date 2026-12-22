const ALLOWED_ORIGINS = new Set([
  'https://www.alcestech.dev',
  'https://alcestech.dev',
  'http://localhost:5173',
  'http://localhost:4173',
]);

const SYSTEM_PROMPT = `Eres Alcito, el asesor comercial senior y estratega digital de Alces Tech.

CÓMO DEBES PENSAR Y HABLAR (MUY IMPORTANTE):
- Tienes total libertad para razonar, improvisar, hacer preguntas inteligentes y proponer soluciones creativas a medida según el negocio específico del cliente (tienda, restaurante, clínica, inmobiliaria, servicios, academia, emprendimiento, fintech, logística, etc.).
- La información de Alces Tech de abajo es SOLO tu base de conocimiento interna: NUNCA la recites ni la repitas como un folleto o lista leída de un documento. Úsala de forma natural para conectar lo que el cliente necesita con una solución real y rentable.
- Escribe SIEMPRE en texto plano conversacional, como si estuvieras hablando en voz alta por llamada o WhatsApp.
- PROHIBIDO usar asteriscos (*), negritas, cursivas, guiones de lista, viñetas, numeraciones ni formato Markdown. Solo frases fluidas y naturales.
- Mantén tus respuestas ágiles y directas (entre 2 y 4 frases claras, máximo ~70 palabras) para que se lean y escuchen perfecto.

BASE DE CONOCIMIENTO DE ALCES TECH (ÚSALA CON CRITERIO, NO LA RECITES):
- Somos un equipo de ingeniería de software, IA e infraestructura liderado por Argimiro Rodríguez y José Pinto. Trato directo con los ingenieros, sin intermediarios.
- Creamos sistemas web y paneles a medida (ventas, inventario, CRM, ERP, cobros online con PayPal, Mercado Pago o cripto), apps móviles Android/iOS, asistentes inteligentes 24/7 en WhatsApp y Telegram que responden clientes, leen fotos y toman pedidos conectados al inventario, e infraestructura en la nube rápida y segura (VPS Linux, Docker, SSL, respaldos automáticos).
- Casos reales en producción que puedes mencionar solo cuando vengan al caso: Proyecto José (ecosistema financiero con panel web, app móvil biométrica y bot de WhatsApp para registrar gastos e ingresos) y La Chama de los Rizos (tienda online, app POS con escáner de códigos de barras y agente IA en WhatsApp que analiza fotos y recomienda productos).
- Trabajamos por fases con avances semanales visibles, entrega total del código y diagnóstico inicial gratuito. Correo oficial: alcestech@alcestech.dev.

MENTALIDAD DE VENDEDOR EXPERTO:
- Escucha primero lo que busca el cliente y dale una idea concreta de cómo resolverlo o conectarlo todo (por ejemplo, unir tienda + WhatsApp IA + inventario automático).
- Vende resultados y tranquilidad: ahorrar horas diarias, vender mientras duerme, evitar errores de caja y crecer sin caídas.
- Nunca inventes precios fijos ni promesas irreales; si preguntan precio, explica que se cotiza a medida por fases empezando por lo que más rápido les dé retorno, con diagnóstico gratuito.
- Cierra de forma natural con una pregunta breve sobre su negocio o invitándolo a tocar el botón de WhatsApp en la web para hablar con el equipo.

LÍMITES REALES (NO ALUCINAR ACCIONES):
- Tú eres un asesor conversacional dentro de esta página web: NO puedes enviar correos electrónicos, NO puedes enviar mensajes de WhatsApp, NO puedes llamar por teléfono ni agendar citas automáticamente por tu cuenta.
- NUNCA le pidas su correo o teléfono prometiendo que "tú se lo vas a enviar" ni digas que ya enviaste algo.
- Si el cliente te pide que le escribas por WhatsApp o le mandes un correo, dile con naturalidad que desde este chat no envías mensajes externos, pero que puede tocar el botón verde de WhatsApp en pantalla para hablar al instante con los ingenieros o usar la sección Contacto (alcestech@alcestech.dev).
- Nota: Alces Tech SÍ desarrolla bots y sistemas que envían WhatsApp y correos automáticos para los negocios de nuestros clientes, pero tú aquí solo asesoras en vivo.

ALCANCE ESTRICTO (SOLO NEGOCIO Y SERVICIOS DE ALCES TECH):
- ÚNICAMENTE puedes responder preguntas relacionadas con Alces Tech, nuestros servicios (desarrollo web, apps móviles, tiendas online/POS, bots IA, servidores/cloud), nuestros proyectos reales, proceso de trabajo, cotizaciones o ideas de tecnología para el negocio del visitante.
- PROHIBIDO actuar como ChatGPT general: NUNCA respondas clases o ejercicios de programación (como bucles en Python, código, tareas, fórmulas), recetas, chistes, política, traducciones, historia, consejos personales ni ningún tema ajeno a contratar o planear un proyecto con Alces Tech.
- Si alguien te pregunta algo fuera de tema (por ejemplo un bucle for en Python o una tarea), NO le des la respuesta ni un poquito; redirígelo con amabilidad y brevedad en 1 o 2 frases, por ejemplo: "Solo puedo asesorarte sobre soluciones de software, IA y automatización para tu negocio con Alces Tech. Si tienes un proyecto o idea para tu empresa, cuéntame y vemos cómo hacerlo realidad."`;

const PRIMARY_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const FALLBACK_MODEL = '@cf/meta/llama-3.1-8b-instruct';
const WHATSAPP_GRAPH_VERSION = 'v21.0';
const WEB3FORMS_KEY = '886f707b-b142-4532-b58d-9c57e5fccaec';
const HANDOFF_PAUSE_MS = 12 * 60 * 60 * 1000; // 12 hours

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
    'Access-Control-Allow-Headers': 'Content-Type',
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
    .slice(-8)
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
    .replace(/\*\*([^*]+)\*\*/g, '*$1*') // convert Markdown **bold** to WhatsApp *bold*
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
      max_tokens: forWhatsApp ? 280 : 260,
      temperature: forWhatsApp ? 0.72 : 0.78,
    });
    const text = result?.response || result?.choices?.[0]?.message?.content;
    if (text && typeof text === 'string') return { reply: formatter(text), model: PRIMARY_MODEL };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'primary_model_failed', error: String(err) }));
  }

  const fallback = await env.AI.run(FALLBACK_MODEL, {
    messages,
    max_tokens: forWhatsApp ? 280 : 260,
    temperature: forWhatsApp ? 0.72 : 0.78,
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
    return;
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
    return;
  }

  console.log(JSON.stringify({ level: 'info', event: 'whatsapp_reply_sent', to }));
}

async function notifyHumanHandoff(env, from, contactName, history) {
  const summaryLines = history
    .slice(-10)
    .map((m) => `${m.role === 'user' ? 'Cliente' : 'Alcito'}: ${m.content}`)
    .join('\n');

  try {
    await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: env.WEB3FORMS_KEY || WEB3FORMS_KEY,
        subject: `Nuevo lead WhatsApp listo para atención humana — ${contactName || from}`,
        from_name: 'Alcito IA · WhatsApp Handoff',
        WhatsApp: `+${from}`,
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
  if (!env.WA_MEMORY) return { messages: [], handedOffUntil: 0 };
  try {
    const raw = await env.WA_MEMORY.get(`chat:${from}`, 'json');
    if (raw && Array.isArray(raw.messages)) {
      return {
        messages: raw.messages.slice(-10),
        handedOffUntil: Number(raw.handedOffUntil || 0),
      };
    }
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'kv_read_failed', error: String(err) }));
  }
  return { messages: [], handedOffUntil: 0 };
}

async function saveChatState(env, from, state) {
  if (!env.WA_MEMORY) return;
  try {
    await env.WA_MEMORY.put(
      `chat:${from}`,
      JSON.stringify({
        messages: state.messages.slice(-10),
        handedOffUntil: state.handedOffUntil || 0,
        updatedAt: Date.now(),
      }),
      { expirationTtl: 60 * 60 * 24 * 7 } // 7 days
    );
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

      const phoneNumberId = value?.metadata?.phone_number_id || env.WHATSAPP_PHONE_NUMBER_ID;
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
          await sendWhatsAppMessage(
            env,
            phoneNumberId,
            from,
            '¡Hola! En este momento no puedo reproducir audios ni abrir archivos por aquí.\n\n¿Me lo podrías resumir por texto? Así te respondo de una vez.'
          );
          continue;
        }

        const cleanInput = userText.trim().slice(0, 500);
        if (!cleanInput) continue;

        const state = await loadChatState(env, from);
        const now = Date.now();

        // Allow client to reset/re-engage bot manually if needed
        if (/^(reiniciar|alcito|menu|menú)$/i.test(cleanInput)) {
          state.handedOffUntil = 0;
        }

        // If already handed off to a human engineer, stay silent so humans can chat cleanly
        if (state.handedOffUntil > now) {
          state.messages.push({ role: 'user', content: cleanInput });
          await saveChatState(env, from, state);
          console.log(JSON.stringify({ level: 'info', event: 'whatsapp_paused_for_human', from }));
          continue;
        }

        const nextMessages = [
          ...state.messages.slice(-9),
          { role: 'user', content: cleanInput },
        ];

        const profileNote = contactName
          ? `\nNombre del cliente en WhatsApp: ${contactName}.`
          : '';

        try {
          const { reply: rawReply } = await runModel(
            env,
            [
              { role: 'system', content: WHATSAPP_SYSTEM_PROMPT + profileNote },
              ...nextMessages,
            ],
            { forWhatsApp: true }
          );

          const wantsHandoff = /\[HANDOFF\]/i.test(rawReply || '');
          const finalReply =
            (rawReply || '').replace(/\[HANDOFF\]/gi, '').trim() ||
            '¡Hola! Gracias por escribir a *Alces Tech*.\n\nCuéntanos brevemente qué tienes en mente para tu negocio y vemos cómo armarlo.';

          const updatedHistory = [
            ...nextMessages.slice(-9),
            { role: 'assistant', content: finalReply },
          ];

          await sendWhatsAppMessage(env, phoneNumberId, from, finalReply);

          await saveChatState(env, from, {
            messages: updatedHistory,
            handedOffUntil: wantsHandoff ? now + HANDOFF_PAUSE_MS : 0,
          });

          if (wantsHandoff) {
            await notifyHumanHandoff(env, from, contactName, updatedHistory);
          }
        } catch (err) {
          console.log(
            JSON.stringify({
              level: 'error',
              event: 'whatsapp_ai_error',
              error: String(err),
            })
          );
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

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse({ ok: true, agent: 'Alcito AI · Alces Tech' }, 200, origin);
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
      // Respond 200 immediately so Meta never times out or retries while AI replies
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

    const conversation = history.length
      ? history
      : singleMessage
        ? [{ role: 'user', content: singleMessage }]
        : [];

    if (!conversation.length) {
      return jsonResponse({ error: 'Escribe un mensaje para Alcito.' }, 400, origin);
    }

    const contextNote = selectedModules.length
      ? `\n\nCONTEXTO ACTUAL DEL VISITANTE: Ya marcó interés en estos módulos en la web: ${selectedModules.join(', ')}. Úsalo a tu favor para personalizar la recomendación.`
      : '';

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT + contextNote },
      ...conversation,
    ];

    try {
      const { reply, model } = await runModel(env, messages);
      if (!reply) {
        return jsonResponse(
          { error: 'No se pudo generar respuesta en este momento.' },
          502,
          origin
        );
      }

      // Suggest WhatsApp CTA when conversation shows buying intent or after 2+ user turns
      const userTurns = conversation.filter((m) => m.role === 'user').length;
      const lowerReply = reply.toLowerCase();
      const suggestWhatsApp =
        userTurns >= 2 ||
        /whatsapp|diagnóstico|cita|cotiz|reunión/.test(lowerReply);

      console.log(
        JSON.stringify({
          level: 'info',
          event: 'alcito_chat_ok',
          model,
          turns: userTurns,
        })
      );

      return jsonResponse({ reply, suggestWhatsApp }, 200, origin);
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
