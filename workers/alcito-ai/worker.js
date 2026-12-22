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

async function runModel(env, messages) {
  try {
    const result = await env.AI.run(PRIMARY_MODEL, {
      messages,
      max_tokens: 260,
      temperature: 0.78,
    });
    const text = result?.response || result?.choices?.[0]?.message?.content;
    if (text && typeof text === 'string') return { reply: cleanPlainText(text), model: PRIMARY_MODEL };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', event: 'primary_model_failed', error: String(err) }));
  }

  const fallback = await env.AI.run(FALLBACK_MODEL, {
    messages,
    max_tokens: 260,
    temperature: 0.78,
  });
  const text = fallback?.response || fallback?.choices?.[0]?.message?.content || '';
  return { reply: cleanPlainText(text), model: FALLBACK_MODEL };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse({ ok: true, agent: 'Alcito AI · Alces Tech' }, 200, origin);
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
