require('dotenv').config();
const express = require('express');
const admin = require('firebase-admin');
const session = require('cookie-session');
const axios = require('axios');
const path = require('path');
const fs = require('fs');
const { FieldValue, FieldPath } = require('@google-cloud/firestore');
const Busboy = require('busboy');
const sharp = require('sharp');
const uuid = require('uuid-v4');

const PLANOS = require("./apoiador/planos");
const { PreApproval } = require("mercadopago");
const mercadopagoClient = require("./apoiador/mercadopago");
const crypto = require('crypto');

const catalogoCosmeticos = require('./catalogo');

const { aplicarBeneficiosApoiador, aplicarCargoDiscord, aplicarTituloIntergalatico } = require("./apoiador/beneficios");

const { mapearHomebrew, melhoriasDisponiveis, encantamentosDisponiveis } = require('./utils');
const dadosLivro = { classesRPG, complicacoesRPG, magiasRPG, itensRPG, origensRPG, poderesRPG, poderesClassesRPG, poderesRacasRPG, racasRPG, deusesRPG, herancasPorRaca, habilidadesClassesRPG } = require('./regras');

const app = express();
app.set('trust proxy', 1);

if (!admin.apps.length) {
    const rodandoLocal = process.env.FUNCTIONS_EMULATOR || process.env.NODE_ENV !== 'production';

    if (rodandoLocal) {
        try {
            const serviceAccount = require("./atormentado-77fc9-firebase-adminsdk-fbsvc-f9096305f6.json");
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount),
                storageBucket: "atormentado-77fc9.firebasestorage.app"
            });
        } catch (e) {
            console.error("JSON local não encontrado, usando credenciais padrão.");
            admin.initializeApp();
        }
    } else {
        admin.initializeApp();
    }
}
const db = admin.firestore();
const bucket = admin.storage().bucket();
db.settings({ ignoreUndefinedProperties: true });
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, '../static')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('multipart/form-data')) {
        return next();
    }

    const busboy = Busboy({ headers: req.headers });
    req.body = req.body || {};
    req.files = req.files || {};

    busboy.on('field', (fieldname, val) => {
        req.body[fieldname] = val;
    });

    busboy.on('file', (fieldname, file, infoOrFilename, encoding, mimetype) => {
        const filename = typeof infoOrFilename === 'object' ? infoOrFilename.filename : infoOrFilename;
        const mimeType = typeof infoOrFilename === 'object' ? infoOrFilename.mimeType : mimetype;
        
        const buffers = [];
        file.on('data', (data) => buffers.push(data));
        file.on('end', () => {
            req.files[fieldname] = {
                name: filename,
                mimetype: mimeType,
                data: Buffer.concat(buffers) 
            };
        });
    });

    busboy.on('finish', () => {
        next();
    });

    if (req.rawBody) {
        busboy.end(req.rawBody);
    } else {
        req.pipe(busboy); 
    }
});

app.use(session({
  name: '__session',
  keys: [process.env.FLASK_SECRET_KEY || 'chave-secreta-atormentada'],
  maxAge: 30 * 24 * 60 * 60 * 1000,
  secure: false,
  sameSite: 'lax',
  httpOnly: true,
  signed: false
}));

const loginObrigatorio = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect('/?abrirLogin=true');
  }
  next();
};

const acessoBetaObrigatorio = async (req, res, next) => {
  if (!req.session.user) {
    return res.redirect('/?abrirLogin=true');
  }
  
  try {
      const userDoc = await db.collection('usuarios').doc(req.session.user).get();
      const dadosBanco = userDoc.exists ? userDoc.data() : {};
      
      const eApoiadorTier3 = tierEfetivo(dadosBanco?.apoiador) === 3;
      const eBetaTester = dadosBanco?.titulos?.includes("Beta Tester");
      const eAcessoLiberado = dadosBanco?.acesso === true;

      if (!eApoiadorTier3 && !eBetaTester && !eAcessoLiberado) {
          return res.redirect('/?erroAcesso=true');
      }
      
      next();
  } catch (e) {
      console.error("Erro ao verificar permissões:", e);
      return res.redirect('/');
  }
};

const acessoDeveloper = async (req, res, next) => {
  if (!req.session.user) {
    return res.redirect('/?abrirLogin=true');
  }
  
  try {
      const userDoc = await db.collection('usuarios').doc(req.session.user).get();
      const dadosBanco = userDoc.exists ? userDoc.data() : {};
      
      const eEmailDev = dadosBanco?.email?.includes("golinho412@gmail.com");

      if (!eEmailDev) {
          return res.redirect('/?erroAcesso=true');
      }
      
      next();
  } catch (e) {
      console.error("Erro ao verificar permissões:", e);
      return res.redirect('/');
  }
};

const garantirArray = (valor) => {
    if (!valor) return [];
    return Array.isArray(valor) ? valor : [valor];
};

const paraInt = (valor, padrao = 0) => {
    const n = parseInt(valor);
    return isNaN(n) ? padrao : n;
};

app.use((req, res, next) => {
  res.locals.session = req.session;
  res.locals.caminho = req.path;
  res.locals.config_js = {
        apiKey: process.env.APP_API_KEY,
        authDomain: process.env.APP_AUTH_DOMAIN,
        projectId: process.env.APP_PROJECT_ID,
        appId: process.env.APP_APP_ID
    };
  next();
});

app.get('/sitemap.xml', (req, res) => {
    const urls = [
        '/',
        '/personagens',
        '/campanhas',
        '/homebrews',
    ];
    
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    urls.forEach(url => {
        xml += `  <url><loc>https://atormentado.com${url}</loc></url>\n`;
    });
    xml += '</urlset>';
    
    res.header('Content-Type', 'application/xml');
    res.send(xml);
});

const MP_WEBHOOK_SECRET = process.env.MERCADOPAGO_WEBHOOK_SECRET;

function apoiadorVigente(apoiador = {}) {
    if (apoiador.ativo !== true) return false;
    if (apoiador.status === 'cancelled') {
        const v = apoiador.validoAte;
        const ms = v?.toMillis ? v.toMillis() : (v ? new Date(v).getTime() : 0);
        return ms > Date.now();
    }
    return true;
}

function tierEfetivo(apoiador = {}) {
    return apoiadorVigente(apoiador) ? (parseInt(apoiador.tier) || 0) : 0;
}
 
function validarAssinaturaWebhook(req) {
    if (process.env.MP_SKIP_SIGNATURE_CHECK === 'true') {
        console.warn('[Webhook] Validação de assinatura DESATIVADA (modo teste local)');
        return true;
    }
 
    const xSignature = req.headers['x-signature'];
    const xRequestId = req.headers['x-request-id'];
 
    if (!xSignature || !xRequestId || !MP_WEBHOOK_SECRET) {
        console.warn('[Webhook] Headers de assinatura ausentes ou secret não configurado.');
        return false;
    }
 
    const partes = xSignature.split(',').reduce((acc, parte) => {
        const [chave, valor] = parte.split('=');
        if (chave && valor) acc[chave.trim()] = valor.trim();
        return acc;
    }, {});
 
    const ts = partes.ts;
    const hashRecebido = partes.v1;
 
    if (!ts || !hashRecebido) return false;
 
    const dataId = req.query['data.id'] || req.query.id;
    const manifest = `id:${dataId};request-id:${xRequestId};ts:${ts};`;
 
    const hashCalculado = crypto
        .createHmac('sha256', MP_WEBHOOK_SECRET)
        .update(manifest)
        .digest('hex');
 
    const a = Buffer.from(hashCalculado);
    const b = Buffer.from(hashRecebido);
    if (a.length !== b.length) return false;
 
    return crypto.timingSafeEqual(a, b);
}
 
async function identificarUsuarioETier(assinatura) {
    const referencia = assinatura.external_reference || '';
    const [uidExtraido, tierExtraido] = referencia.split('|');
 
    let tier = parseInt(tierExtraido) || 0;
    let userDoc = null;
 
    if (uidExtraido) {
        const doc = await db.collection("usuarios").doc(uidExtraido).get();
        if (doc.exists) userDoc = doc;
    }
 
    if (tier === 0) {
        const motivo = assinatura.reason || '';
        if (motivo.includes("Apóstolo")) tier = 2;
        else if (motivo.includes("Lorde")) tier = 3;
        else if (motivo.includes("Atormentado")) tier = 1;
        else if (motivo.includes("Core")) tier = 3;
    }
 
    if (!userDoc && assinatura.payer_email) {
        const snap = await db.collection("usuarios").where("email", "==", assinatura.payer_email).limit(1).get();
        if (!snap.empty) userDoc = snap.docs[0];
    }
 
    return { userDoc, tier };
}
 
async function processarCobrancaAssinatura(authorizedPaymentId) {
    const resposta = await axios.get(
        `https://api.mercadopago.com/authorized_payments/${authorizedPaymentId}`,
        { headers: { Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}` } }
    );
    const fatura = resposta.data;
 
    if (fatura.status !== 'processed' || fatura.payment?.status !== 'approved') {
        console.log(`[Webhook] Fatura ${authorizedPaymentId} ainda não paga (fatura: ${fatura.status}, pagamento: ${fatura.payment?.status || 'N/A'}) — ignorando.`);
        return;
    }
 
    const preApproval = new PreApproval(mercadopagoClient);
    const assinatura = await preApproval.get({ id: fatura.preapproval_id });
 
    const { userDoc, tier } = await identificarUsuarioETier(assinatura);
 
    if (!userDoc) {
        console.error(`[Webhook] Cobrança ${authorizedPaymentId}: usuário não encontrado (assinatura ${fatura.preapproval_id}).`);
        return;
    }
 
    if (tier < 2) return;
 
    const resultado = await aplicarTituloIntergalatico(
        db,
        userDoc.id,
        `subscription_authorized_payment_${authorizedPaymentId}`
    );
 
    if (resultado.jaProcessado) {
        console.log(`[Webhook] Cobrança ${authorizedPaymentId} já processada — ignorando.`);
    } else if (resultado.titulo) {
        console.log(`🪐 Título "${resultado.titulo}" entregue para UID: ${userDoc.id} (cobrança ${authorizedPaymentId})`);
    } else {
        console.log(`[Webhook] UID ${userDoc.id} já tem todos os títulos intergalácticos.`);
    }
}
 
app.post("/api/apoio/webhook", async (req, res) => {
    try {
        if (!validarAssinaturaWebhook(req)) {
            console.warn('[Webhook] Assinatura inválida — notificação ignorada.');
            return res.sendStatus(200);
        }
 
        const notifId = req.query['data.id'] || req.body?.data?.id;
        const tipoEvento = req.query.type || req.body?.type;
        if (!notifId) return res.sendStatus(200);
 
        if (tipoEvento === 'subscription_authorized_payment') {
            try {
                await processarCobrancaAssinatura(notifId);
                return res.sendStatus(200);
            } catch (erroCobranca) {
                console.error("[Webhook] Erro ao processar cobrança:", erroCobranca.response?.data || erroCobranca.message);
                return res.sendStatus(500);
            }
        }
 
        if (tipoEvento !== 'subscription_preapproval') return res.sendStatus(200);
 
        const preApproval = new PreApproval(mercadopagoClient);
        const assinaturaId = notifId;
 
        const assinatura = await preApproval.get({ id: assinaturaId });
        const status = assinatura.status;
 
        const versao = String(assinatura.last_modified || '').replace(/[^0-9A-Za-z]/g, '');
        const chaveIdempotencia = `${tipoEvento}_${assinaturaId}_${status}_${versao}`;
        const eventoRef = db.collection('webhook_eventos_processados').doc(chaveIdempotencia);
        if ((await eventoRef.get()).exists) {
            console.log(`[Webhook] ${chaveIdempotencia} já processado — ignorando.`);
            return res.sendStatus(200);
        }
 
        const { userDoc, tier } = await identificarUsuarioETier(assinatura);
 
        if (tier === 0) return res.sendStatus(200);
 
        if (!userDoc) {
            console.error(`[Webhook] Usuário não encontrado. Referência: ${assinatura.external_reference || 'N/A'}, e-mail: ${assinatura.payer_email || 'N/A'}`);
 
            try {
                if (status !== 'cancelled') {
                    await preApproval.update({ id: assinaturaId, body: { status: "cancelled" } });
                    console.log(`Assinatura ${assinaturaId} cancelada automaticamente — usuário não identificado.`);
                }
            } catch (erroCancelamento) {
                console.error("Erro ao tentar cancelar a assinatura no Mercado Pago:", erroCancelamento.message);
            }
            return res.sendStatus(200);
        }
 
        if (status === "authorized") {
            const dadosAtualizacao = {
                "apoiador.ativo": true,
                "apoiador.tier": String(tier),
                "apoiador.status": status,
                "apoiador.assinaturaId": assinatura.id,
                "apoiador.validoAte": FieldValue.delete(),
                "apoiador.atualizadoEm": FieldValue.serverTimestamp()
            };
 
            await userDoc.ref.update(dadosAtualizacao);
            await aplicarBeneficiosApoiador(db, userDoc.id, tier);
 
            const discordId = userDoc.data().discordId;
            if (discordId) {
                await aplicarCargoDiscord(discordId, tier);
            }
 
            console.log(`✅ Benefícios liberados para UID: ${userDoc.id} (Tier ${tier})`);
 
        } else if (status === "cancelled") {
            const apoiadorDb = userDoc.data().apoiador || {};
 
            if (apoiadorDb.assinaturaId && apoiadorDb.assinaturaId !== assinatura.id) {
                console.log(`[Webhook] Cancelamento de assinatura antiga (${assinatura.id}) ignorado.`);
            } else {
                const validoAte = assinatura.next_payment_date
                    ? admin.firestore.Timestamp.fromDate(new Date(assinatura.next_payment_date))
                    : (apoiadorDb.validoAte || null);
 
                const upd = {
                    "apoiador.status": "cancelled",
                    "apoiador.ativo": !!(validoAte && validoAte.toMillis() > Date.now()),
                    "apoiador.atualizadoEm": FieldValue.serverTimestamp()
                };
                if (validoAte) upd["apoiador.validoAte"] = validoAte;
 
                await userDoc.ref.update(upd);
                console.log(`Assinatura cancelada para UID: ${userDoc.id}, vale até ${validoAte?.toDate?.().toISOString() || 'N/A'}`);
            }
 
        } else if (status === "paused") {
            await userDoc.ref.update({
                "apoiador.ativo": false,
                "apoiador.status": status,
                "apoiador.atualizadoEm": FieldValue.serverTimestamp()
            });
            console.log(`Assinatura pausada para UID: ${userDoc.id}`);
        }
 
        await eventoRef.set({
            usuario: userDoc.id,
            processadoEm: FieldValue.serverTimestamp(),
            tipo: tipoEvento,
            status
        });
 
        return res.sendStatus(200);
    } catch (error) {
        console.error("========== ERRO NO WEBHOOK ==========", error.message);
        return res.sendStatus(200);
    }
});
 
app.post('/apoio/assinar/:planoId', loginObrigatorio, async (req, res) => {
    try {
        const { planoId } = req.params;
        const plano = PLANOS[planoId];
 
        if (!plano) {
            return res.status(404).send("Plano não encontrado.");
        }
 
        const uid = req.session.user;
        const preApproval = new PreApproval(mercadopagoClient);
 
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dadosUsuario = userDoc.exists ? userDoc.data() : {};
        const apoiadorAtual = dadosUsuario.apoiador || {};
 
        if (planoId === 'apoiadorCore_mensal' && dadosUsuario.planoCore !== true) {
            return res.status(403).send("Este plano não está disponível para sua conta.");
        }
 
        // cancela a assinatura anterior só se ainda estiver ativa no Mercado Pago
        if (apoiadorAtual.assinaturaId && apoiadorAtual.status !== 'cancelled') {
            try {
                const antiga = await preApproval.get({ id: apoiadorAtual.assinaturaId });
                if (antiga.status !== 'cancelled') {
                    await preApproval.update({ id: apoiadorAtual.assinaturaId, body: { status: "cancelled" } });
                    console.log(`[Troca de plano] Assinatura antiga ${apoiadorAtual.assinaturaId} cancelada para UID ${uid}`);
                }
            } catch (erro) {
                console.error("Erro ao cancelar assinatura antiga:", erro.message);
            }
        }
 
        const emailUsuario = req.session.email;
        if (!emailUsuario) {
            console.error(`[Assinar] Sessão sem e-mail para UID ${uid}`);
            return res.status(400).send("Não foi possível identificar seu e-mail. Saia e entre novamente na conta.");
        }
 
        const auto_recurring_payload = {
            frequency: 1,
            frequency_type: "months",
            transaction_amount: plano.valor,
            currency_id: "BRL"
        };
 
        const assinatura = await preApproval.create({
            body: {
                reason: plano.nome,
                external_reference: `${uid}|${plano.tier}`,
                payer_email: emailUsuario,
                auto_recurring: auto_recurring_payload,
                back_url: "https://atormentado.com/apoio",
                status: "pending"
            }
        });
 
        return res.redirect(assinatura.init_point);
    } catch (error) {
        console.error("Erro ao criar assinatura:", error.message, error.cause || '');
        res.status(500).send("Erro ao iniciar a assinatura. Tente novamente.");
    }
});
 
app.get("/apoio", loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dadosUsuario = userDoc.exists ? userDoc.data() : {};
        const apoiador = dadosUsuario.apoiador || {};
        const vigente = apoiadorVigente(apoiador);
 
        res.render("apoio", { 
            planos: PLANOS,
            user: req.session.user,
            apoiadorAtivo: vigente,
            tierAtual: vigente ? String(apoiador.tier) : null,
            podeVerPlanoCore: dadosUsuario.planoCore === true,
            temAssinaturaId: !!apoiador.assinaturaId && apoiador.status !== 'cancelled'
        });
    } catch (error) {
        console.error("Erro ao carregar a página de apoio:", error);
        res.status(500).send("Erro ao carregar a página.");
    }
});
 
app.post('/apoio/cancelar', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
 
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dadosUsuario = userDoc.exists ? userDoc.data() : {};
        const apoiadorAtual = dadosUsuario.apoiador || {};
 
        if (!apoiadorAtual.ativo || !apoiadorAtual.assinaturaId) {
            return res.status(400).json({ status: 'erro', mensagem: 'Você não possui uma assinatura ativa.' });
        }
 
        if (apoiadorAtual.status === 'cancelled') {
            return res.status(400).json({ status: 'erro', mensagem: 'Sua assinatura já foi cancelada. Seus benefícios continuam até o fim do período pago.' });
        }
 
        const preApproval = new PreApproval(mercadopagoClient);
 
        const atual = await preApproval.get({ id: apoiadorAtual.assinaturaId });
        const validoAte = atual.next_payment_date
            ? admin.firestore.Timestamp.fromDate(new Date(atual.next_payment_date))
            : (apoiadorAtual.validoAte || null);
 
        if (atual.status !== 'cancelled') {
            await preApproval.update({
                id: apoiadorAtual.assinaturaId,
                body: { status: "cancelled" }
            });
        }
 
        const upd = {
            "apoiador.status": "cancelled",
            "apoiador.atualizadoEm": FieldValue.serverTimestamp()
        };
        if (validoAte) upd["apoiador.validoAte"] = validoAte;
        await userDoc.ref.update(upd);
 
        console.log(`[Cancelamento manual] Assinatura ${apoiadorAtual.assinaturaId} cancelada por UID ${uid}, vale até ${validoAte?.toDate?.().toISOString() || 'N/A'}`);
 
        return res.json({ status: 'sucesso', mensagem: 'Assinatura cancelada. Seus benefícios continuam até o fim do período já pago.' });
    } catch (error) {
        console.error("Erro ao cancelar assinatura:", error.message);
        res.status(500).json({ status: 'erro', mensagem: 'Erro ao cancelar assinatura. Tente novamente.' });
    }
});

app.get('/discord/conectar', loginObrigatorio, (req, res) => {
    const params = new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID,
        redirect_uri: 'https://atormentado.com/discord/callback',
        response_type: 'code',
        scope: 'identify guilds.join'
    });
    res.redirect(`https://discord.com/oauth2/authorize?${params}`);
});

app.get('/discord/callback', loginObrigatorio, async (req, res) => {
    const { code } = req.query;
    const uid = req.session.user;

    if (!code) {
        console.error('[Discord] Callback sem code — usuário provavelmente cancelou a autorização.');
        return res.redirect('/conta?erroDiscord=true');
    }

    try {
        const tokenResponse = await axios.post('https://discord.com/api/oauth2/token',
            new URLSearchParams({
                client_id: process.env.DISCORD_CLIENT_ID,
                client_secret: process.env.DISCORD_CLIENT_SECRET,
                grant_type: 'authorization_code',
                code,
                redirect_uri: 'https://atormentado.com/discord/callback'
            }),
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );

        const { access_token } = tokenResponse.data;

        const userResponse = await axios.get('https://discord.com/api/users/@me', {
            headers: { Authorization: `Bearer ${access_token}` }
        });

        const discordId = userResponse.data.id;

        await db.collection('usuarios').doc(uid).update({
            discordId: discordId,
            insignias: FieldValue.arrayUnion('discord')
        });

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dadosUsuario = userDoc.data();
        const apoiador = dadosUsuario.apoiador || {};

        if (apoiadorVigente(apoiador)) {
            await aplicarCargoDiscord(discordId, apoiador.tier);
        }

        res.redirect('/conta?discordConectado=true');
    } catch (error) {
        console.error('[Discord] Erro ao conectar:', error.response?.data || error.message);
        res.redirect('/conta?erroDiscord=true');
    }
});

app.post('/discord/desconectar', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;

        await db.collection('usuarios').doc(uid).update({
            discordId: FieldValue.delete(),
            discordUsername: FieldValue.delete(),
            insignias: FieldValue.arrayRemove('discord')
        });

        console.log(`[Discord] Desconectado — UID: ${uid}`);
        return res.json({ status: 'sucesso' });
    } catch (error) {
        console.error('[Discord] Erro ao desconectar:', error.message);
        res.status(500).json({ status: 'erro', mensagem: 'Erro ao desconectar Discord. Tente novamente.' });
    }
});

app.get('/', async (req, res) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');

    const configuracoesDestaque = [
        /*
        { 
            id: "XOC8PoBxdtXJC7CoE4qO8PwmWKJ3", 
            moldura: "assets/molduras/moldura_insignia_dinossauroGeometrico.png", 
            titulo: "VENCEDOR DO 2° CONCURSO", 
            posicao: "1°" 
        },
        */
       
        /*{
            titulo: "Halloween 2026 👻🎃",
            descricao: "Comemore o halloween desse ano com uma moldura especial!",
            resgate: true
        }*/
        
    ];

    let destaques = [];

    try {
        const dtqs = configuracoesDestaque.map(async (cfg) => {

             if (!cfg.id) {
                return {
                    titulo: cfg.titulo,
                    descricao: cfg.descricao,
                    resgate: cfg.resgate || false
                };
            }

            const doc = await db.collection('usuarios').doc(cfg.id).get();
            
            if (doc.exists) {
                const dados = doc.data();
                return {
                    nome: dados.username || dados.nome || "Desconhecido",
                    foto: dados.foto,
                    moldura: cfg.moldura || "/assets/molduras/molduraVermelha.png",
                    titulo: cfg.titulo,
                    posicao: cfg.posicao,
                    publico: dados.publico === true,
                    descricao: cfg.descricao || "",
                    hashId: Buffer.from(cfg.id).toString('base64url'),
                    resgate: false
                };
            }
            return null;
        });

        destaques = (await Promise.all(dtqs)).filter(d => d !== null);

    } catch (e) {
        console.error("Erro ao buscar destaques para a home:", e);
    }

    res.render('home', { destaquesArray: destaques }); 
});

app.post('/api/resgatar-insignia', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const insignia = 'halloween26';

        const userRef = db.collection('usuarios').doc(uid);
        const doc = await userRef.get();

        if (!doc.exists) return res.status(404).json({ status: 'erro', mensagem: 'Sua conta não foi encontrada.' });

        const dados = doc.data();
        const insignias = dados.insignias || [];

        if (insignias.includes(insignia)) {
            return res.json({ status: 'info', mensagem: 'Você já resgatou esta moldura!' });
        }

        await userRef.update({
            insignias: FieldValue.arrayUnion(insignia),
        });

        return res.json({ status: 'sucesso', mensagem: 'Moldura de halloween adicionada ao seu Perfil!' });

    } catch (error) {
        console.error('Erro ao resgatar insignia:', error);
        res.status(500).json({ status: 'erro', mensagem: 'Erro interno no servidor.' });
    }
});

app.get('/manutencao', (req, res) => {
  res.render('manutencao');
});

app.get('/sobre-atormentado', (req, res) => {
  res.render('sobre-atormentado');
});

app.get('/contato', (req, res) => {
  res.render('contato');
});

app.get('/politica-privacidade', (req, res) => {
  res.render('politica-privacidade');
});

app.post('/login-google', async (req, res) => {
    const { uid, email, google_token, nome, foto } = req.body;
    let fotoPerfil = foto;

    if (google_token) {
        try {
            const urlPeople = "https://people.googleapis.com/v1/people/me?personFields=photos";
            const resposta = await axios.get(urlPeople, {
                headers: { Authorization: `Bearer ${google_token}` }
            });
            
            if (resposta.status === 200 && resposta.data.photos) {
                fotoPerfil = resposta.data.photos[0].url.split('=')[0] + "=s400";
            }
        } catch (e) {
            console.error("Erro People API:", e.message);
        }
    }

    const molduraPadrao = "assets/molduras/molduraVermelha.png";

    try {
        const userRef = db.collection('usuarios').doc(uid);
        const doc = await userRef.get();

        let nomeUsuario = nome;
        let molduraAtual = molduraPadrao;
        let dadosBanco = doc.exists ? doc.data() : null;

        if (doc.exists) {
            nomeUsuario = dadosBanco.username || nome;
            molduraAtual = dadosBanco.moldura || molduraPadrao;
            const fotoAtualBanco = dadosBanco.foto || "";
            
            if (fotoAtualBanco.includes("firebasestorage.googleapis.com")) {
                fotoPerfil = fotoAtualBanco; 
            } else {
                await userRef.update({ foto: fotoPerfil });
            }
        } else {
            await userRef.set({
                username: nome,
                email: email,
                moldura: molduraPadrao,
                foto: fotoPerfil,
                titulos: [],
                insignias: [],
                apoiador: { ativo: false, tier: null }
            });
        }

        req.session.user = uid;
        req.session.email = email;
        req.session.nome = nomeUsuario;
        req.session.foto = fotoPerfil;
        req.session.moldura = molduraAtual;

        console.log(">>> Sessão gravada no servidor:", req.session);

        res.set('Cache-Control', 'private');

        return res.status(200).json({ status: "sucesso" });
    } catch (e) {
        console.error("Erro no Firestore:", e);
        res.status(500).json({ status: "erro", mensagem: e.message });
    }
});

app.get('/conta', loginObrigatorio, async (req, res) => {
    const uid = req.session.user;
    
    try {
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dados = userDoc.exists ? userDoc.data() : {};

        req.session.foto = dados.foto;

        const insignias = dados.insignias || [];
        const apoiador = dados.apoiador || {};
        const ativo = apoiadorVigente(apoiador);
        const tierNum = tierEfetivo(apoiador);

        const listaTitulos = dados.titulos || [];

        const configDoc = await db.collection('configuracoes_globais').doc('puHYRajKWdwYNIibRTsi').get();
        let travaImagens = true;
        
        if (configDoc.exists && configDoc.data().travaImagens !== undefined) {
            travaImagens = configDoc.data().travaImagens;
        }

        const assetsRef = await db.collection('assets').doc('YcQOSbPePDVMkvRgCiff').get();
        let todasMolduras = [];
        
        if (assetsRef.exists) {
            todasMolduras = assetsRef.data().molduras || [];
            todasMolduras = todasMolduras.map(m => m.replace(/\\/g, '/'));
        }

        const usuario = {
            hashId: Buffer.from(uid).toString('base64url'),
            foto: dados.foto || req.session.foto,
            email: req.session.email,
            nome: dados.username || req.session.nome,
            moldura_atual: dados.moldura || 'assets/molduras/molduraVermelha.png',
            publico: dados.publico || false,
            mensagem: dados.mensagem || '',
            tituloAtivo: dados.tituloAtivo || null,
            tituloCor: dados.tituloCor || '#890000',
            titulosPublicos: dados.titulosPublicos || [],
            moldurasPublicas: dados.moldurasPublicas || [],
            discordConectado: !!dados.discordId,
            likes: dados.likes || [],
            cores: todasMolduras.filter(m => 
                !m.includes('molduraT') && 
                !m.includes('moldura_insignia_') && 
                !m.includes('moldura_')
            ),
            orgulho: todasMolduras.filter(m => m.includes('moldura_') && !m.includes('moldura_insignia_')),
            apoio: ativo ? todasMolduras.filter(m => {
                if (!m.includes('molduraT')) return false;
                const tierM = parseInt(m.split('molduraT')[1][0]);
                return tierNum >= tierM;
            }) : [],
            insignias: todasMolduras.filter(m => {
                if (!m.includes('moldura_insignia_')) return false;
                const nomeInsignia = m.split('moldura_insignia_')[1].replace(/\.(png|gif)$/i, '');
                return insignias.includes(nomeInsignia);
            }),
            titulos: listaTitulos,
            tier_original: tierNum,
            texto_apoio: (dados.email === 'golinho412@gmail.com' || req.session.email === 'golinho412@gmail.com') ? "Criador" : (ativo && tierNum === 3) ? "Lorde da Tempestade" : (ativo && tierNum === 2) ? "Apóstolo da Tempestade" : ativo ? "Atormentado" : null,
        };

        res.render('conta', { 
            usuario,
            userAtual: req.session.user,
            travaImagens
        });
    } catch (e) {
        res.status(500).send("Erro ao carregar conta: " + e.message);
    }
});

app.post('/upload-avatar', loginObrigatorio, async (req, res) => {
    try {
        if (!req.files || !req.files.avatar) {
            return res.status(400).json({ status: 'erro', mensagem: 'Nenhum arquivo enviado.' });
        }

        const uid = req.session.user;
        const file = req.files.avatar;

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data() || {};
        const isTier1 = tierEfetivo(userData.apoiador) >= 1;

        const configDoc = await db.collection('configuracoes_globais').doc('puHYRajKWdwYNIibRTsi').get();
        let travaImagens = true;
        
        if (configDoc.exists && configDoc.data().travaImagens !== undefined) {
            travaImagens = configDoc.data().travaImagens;
        }

        const permiteUpload = !travaImagens || isTier1;

        if (!permiteUpload) {
            return res.status(403).json({ status: 'erro', mensagem: 'O upload de avatar customizado é exclusivo para apoiadores.' });
        }

        const fileName = `avatars/${uid}.png`;
        const blob = bucket.file(fileName);
        const accessToken = uuid();

        const blobStream = blob.createWriteStream({
            metadata: {
                contentType: 'image/png',
                metadata: {
                    firebaseStorageDownloadTokens: accessToken
                }
            },
            public: true,
            resumable: false
        });

        blobStream.on('error', (err) => {
            console.error('Erro no Storage Stream:', err);
            res.status(500).json({ status: 'erro', mensagem: 'Erro ao enviar para o Storage.' });
        });

        blobStream.on('finish', async () => {
            const encodedPath = encodeURIComponent(fileName);
            const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodedPath}?alt=media&token=${accessToken}`;

            try {
                await db.collection('usuarios').doc(uid).update({
                    foto: publicUrl
                });

                req.session.foto = publicUrl;
                
                res.status(200).json({ status: 'sucesso', fotoUrl: publicUrl });

            } catch (firestoreError) {
                console.error('Erro ao atualizar Firestore pós-upload:', firestoreError);
                res.status(500).json({ status: 'erro', mensagem: 'Foto enviada, mas falha ao salvar no banco.' });
            }
        });

        const processedBuffer = await sharp(file.data)
            .resize(200, 200, { 
                fit: 'cover',
                position: 'center'
            })
                .png() 
                .toBuffer();

        blobStream.end(processedBuffer);

    } catch (e) {
        console.error("Erro geral no upload:", e);
        res.status(500).json({ status: 'erro', mensagem: e.message });
    }
});

app.post('/salvar-perfil', loginObrigatorio, async (req, res) => {
    const uid = req.session.user;
    const formBruto = req.body;
    const novoUsername = formBruto.username;
    const novaMensagem = req.body.mensagem;
    const novaMoldura = formBruto.moldura_selecionada;
    const tituloAtivoForm = formBruto.tituloAtivo || '';
    const tituloCorForm = formBruto.tituloCor || '#890000';
    try {
        const usernameQuery = await db.collection('usuarios').where('username', '==', novoUsername).get();
        let nomeEmUso = false;
        
        usernameQuery.forEach(doc => {
            if (doc.id !== uid) {
                nomeEmUso = true;
            }
        });

        if (nomeEmUso) {
            return res.send(`
                <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
                <body style="background-color: #121212;">
                    <script>
                        Swal.fire({
                            icon: 'error',
                            title: 'Nome indisponível',
                            text: 'O nome "${novoUsername}" já está em uso por outro jogador. Por favor, escolha outro.',
                            background: '#1e1e1e', 
                            color: '#fff', 
                            confirmButtonColor: '#890000'
                        }).then(() => {
                            window.history.back();
                        });
                    </script>
                </body>
            `);
        }

        const userDocAtual = await db.collection('usuarios').doc(uid).get();
        const dadosAtuais = userDocAtual.exists ? userDocAtual.data() : {};
        const titulosUsuario = (userDocAtual.exists && userDocAtual.data().titulos) || [];

        if (tituloAtivoForm && !titulosUsuario.includes(tituloAtivoForm)) {
            return res.status(400).send("Título selecionado é inválido.");
        }

        const corValida = /^#[0-9A-Fa-f]{6}$/.test(tituloCorForm) ? tituloCorForm : '#890000';

        let titulosPublicosForm = garantirArray(formBruto['titulosPublicos'] || formBruto['titulosPublicos[]']);
        titulosPublicosForm = titulosPublicosForm.filter(t => t && t.trim() !== '');
        const titulosPublicosUnicos = [...new Set(titulosPublicosForm)];

        const apoiadorAtualDados = dadosAtuais.apoiador || {};
        const ehApoiadorTier1Mais = tierEfetivo(apoiadorAtualDados) >= 1 || (dadosAtuais.email === 'golinho412@gmail.com');
        const maxTitulosPublicos = ehApoiadorTier1Mais ? 8 : 4;

        if (titulosPublicosUnicos.length > maxTitulosPublicos) {
            return res.status(400).send("Número de títulos selecionados excede o limite permitido.");
        }

        for (const t of titulosPublicosUnicos) {
            if (!titulosUsuario.includes(t)) {
                return res.status(400).send("Título selecionado é inválido.");
            }
            if (t === tituloAtivoForm) {
                return res.status(400).send("Um título selecionado não pode ser igual ao título principal.");
            }
        }

        const isPublico = formBruto.perfil_publico === 'true';
        let moldurasPub = req.body.moldurasPublicas || [];
        if (!Array.isArray(moldurasPub)) moldurasPub = [moldurasPub];
        moldurasPub = moldurasPub.filter(m => m !== '');

        const batch = db.batch();
        const userRef = db.collection('usuarios').doc(uid);

        const dadosAtualizacao = {
            username: novoUsername,
            moldura: novaMoldura,
            publico: isPublico,
            mensagem: novaMensagem,
            moldurasPublicas: moldurasPub,
            titulosPublicos: titulosPublicosUnicos,
            tituloCor: corValida
        };

        if (tituloAtivoForm) {
            dadosAtualizacao.tituloAtivo = tituloAtivoForm;
        } else {
            dadosAtualizacao.tituloAtivo = FieldValue.delete();
        }

        batch.update(userRef, dadosAtualizacao);

        const mestreQuery = await db.collection('campanhas').where('mestre.id', '==', uid).get();
        mestreQuery.forEach(doc => {
            batch.update(doc.ref, {
                'mestre.nome': novoUsername
            });
        });

        const jogadorQuery = await db.collection('campanhas').where(`jogadores.${uid}.id`, '==', uid).get();
        jogadorQuery.forEach(doc => {
            batch.update(doc.ref, {
                [`jogadores.${uid}.nome`]: novoUsername
            });
        });

        await batch.commit();

        req.session.nome = novoUsername;
        req.session.moldura = novaMoldura;

        res.redirect('/conta');
    } catch (e) {
        console.error("Erro ao salvar perfil e atualizar campanhas:", e);
        res.status(500).send("Erro ao salvar: " + e.message);
    }
});

app.get('/logout', loginObrigatorio, (req, res) => {
  req.session = null;
  res.redirect('/');
});

let cacheComunidade = {
    dados: null,
    ultimaAtualizacao: 0
};

app.get('/comunidade', loginObrigatorio, async (req, res) => {
    try {
        const agora = Date.now();
        const TEMPO_CACHE_HORAS = 4;
        
        const forceRefresh = req.query.refresh === 'true';

        if (!forceRefresh && cacheComunidade.dados && (agora - cacheComunidade.ultimaAtualizacao < TEMPO_CACHE_HORAS * 60 * 60 * 1000)) {
            return res.render('comunidade', {
                ...cacheComunidade.dados,
                userAtual: req.session.user
            });
        }

        const [snapshotBetaTesters, snapshotUsuarios] = await Promise.all([
            db.collection('usuarios')
                .where('titulos', 'array-contains', 'Beta Tester')
                .where('email', '!=', 'golinho412@gmail.com')
                .get(),
            db.collection('usuarios').get()
        ]);
        
        const titulosAntigos = ['Herói do Catarse', 'Herói da Tempestade'];
        const docsAtivos = [];
        const docsAntigos = [];
        
        snapshotUsuarios.forEach(userDoc => {
            const d = userDoc.data();
            if (d.email === 'golinho412@gmail.com') return;
        
            if (apoiadorVigente(d.apoiador)) {
                docsAtivos.push(userDoc);
            } else if ((d.titulos || []).some(t => titulosAntigos.includes(t))) {
                docsAntigos.push(userDoc);
            }
        });

        let homebrewsPublicas = [];
        let todosOsUsuarios = [];

        snapshotUsuarios.forEach(userDoc => {
            const userData = userDoc.data();
            const hbs = userData.homebrews || {};
            const autor = userData.username || "Anônimo";
            const autorHashId = Buffer.from(userDoc.id).toString('base64url');

            if (userData.username) {
                todosOsUsuarios.push({
                    hashId: autorHashId,
                    username: userData.username,
                    foto: userData.foto || null,
                    moldura: userData.moldura || 'assets/molduras/molduraVermelha.png',
                    tituloAtivo: userData.tituloAtivo || null,
                    tituloCor: userData.tituloCor || '#890000',
                    publico: userData.publico || false,
                    apoiador: userData.apoiador || {},
                    isCriador: userData.email === 'golinho412@gmail.com' 
                });
            }

            Object.keys(hbs).forEach(categoria => {
                const itens = hbs[categoria];
                Object.keys(itens).forEach(hbId => {
                    const hb = itens[hbId];
                    if (hb.publico === true) {
                        homebrewsPublicas.push({
                            ...hb,
                            id_hb: hbId,
                            categoria_hb: categoria,
                            autor_nome: autor,
                            autor_hashId: autorHashId
                        });
                    }
                });
            });
        });

        const processarDocs = (docs) => {
            return docs.map(doc => ({
                id: doc.id,
                hashId: Buffer.from(doc.id).toString('base64url'),
                ...doc.data()
            }));
        };
        
        cacheComunidade.dados = {
            apoiadores: processarDocs(docsAtivos),
            antigos: processarDocs(docsAntigos),
            betaTesters: processarDocs(snapshotBetaTesters.docs),
            homebrews: homebrewsPublicas,
            todosUsuarios: todosOsUsuarios
        };
        cacheComunidade.ultimaAtualizacao = agora;

        res.render('comunidade', {
            ...cacheComunidade.dados,
            userAtual: req.session.user
        });

    } catch (e) {
        console.error("Erro na comunidade:", e);
        res.status(500).send("Erro ao carregar comunidade: " + e.message);
    }
});

app.get('/comercio', loginObrigatorio, async (req, res) => {
    const uid = req.session.user;
    try {
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dados = userDoc.exists ? userDoc.data() : {};
        const valorRT = dados.resquiciosTempestade?.valorRT || 0;
        const insignias = dados.insignias || [];
        const titulos = dados.titulos || [];

        const uidsCriadores = [...new Set(catalogoCosmeticos.map(i => i.criador).filter(Boolean))];
        const mapaCriadores = {};

        if (uidsCriadores.length > 0) {
            const criadoresDocs = await Promise.all(
                uidsCriadores.map(id => db.collection('usuarios').doc(id).get())
            );
            
            criadoresDocs.forEach(doc => {
                if (doc.exists) {
                    const data = doc.data();
                    const hashIdGerado = Buffer.from(doc.id).toString('base64url'); 

                    mapaCriadores[doc.id] = {
                        username: data.username || 'Criador Desconhecido',
                        publico: data.publico === true,
                        hashId: hashIdGerado
                    };
                }
            });
        }

        res.render('comercio', { 
            valorRT, 
            insignias, 
            titulos,
            catalogo: catalogoCosmeticos,
            mapaCriadores
        });
    } catch (error) {
        console.error("Erro ao carregar comércio:", error);
        res.status(500).send("Erro ao carregar comércio.");
    }
});

function extrairIdentificadorMoldura(imgPath) {
    if (!imgPath) return null;
    const match = imgPath.match(/moldura_insignia_(.+)\.(png|gif)$/i);
    return match ? match[1] : null;
}

app.post('/api/comercio/comprar', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const { itemId } = req.body;

        const item = catalogoCosmeticos.find(i => i.id === itemId);
        if (!item) {
            return res.status(404).json({ status: 'erro', mensagem: 'Item não encontrado.' });
        }

        const userRef = db.collection('usuarios').doc(uid);

        const novoSaldo = await db.runTransaction(async (transaction) => {
            const doc = await transaction.get(userRef);
            if (!doc.exists) throw new Error('USUARIO_NAO_ENCONTRADO');

            const dados = doc.data();
            const saldoAtual = Number(dados.resquiciosTempestade?.valorRT) || 0;

            let jaPossui = false;
            let campoAtualizar = null;
            let valorAdicionar = null;

            if (item.tipo === 'Moldura') {
                const identificador = extrairIdentificadorMoldura(item.img);
                if (!identificador) throw new Error('ITEM_MAL_CONFIGURADO');

                const insignias = dados.insignias || [];
                jaPossui = insignias.includes(identificador);
                campoAtualizar = 'insignias';
                valorAdicionar = identificador;
            } else if (item.tipo === 'Título') {
                const titulos = dados.titulos || [];
                jaPossui = titulos.includes(item.nome);
                campoAtualizar = 'titulos';
                valorAdicionar = item.nome;
            } else {
                throw new Error('TIPO_DESCONHECIDO');
            }

            if (jaPossui) throw new Error('JA_POSSUI');
            if (saldoAtual < item.preco) throw new Error('SALDO_INSUFICIENTE');

            const saldoNovo = saldoAtual - item.preco;

            transaction.update(userRef, {
                'resquiciosTempestade.valorRT': saldoNovo,
                [campoAtualizar]: FieldValue.arrayUnion(valorAdicionar)
            });

            return saldoNovo;
        });

        if (item.criador) {
            try {
                const criadorRef = db.collection('usuarios').doc(item.criador);
                await criadorRef.update({
                    'resquiciosTempestade.valorRT': FieldValue.increment(50)
                });
            } catch (erroBonus) {
                console.error(`Erro ao dar 50 RT para o criador ${item.criador}:`, erroBonus.message);
            }
        }

        return res.json({ status: 'sucesso', novoSaldo });
    } catch (error) {
        const mensagens = {
            'JA_POSSUI': 'Você já possui este item.',
            'SALDO_INSUFICIENTE': 'Saldo insuficiente.',
            'USUARIO_NAO_ENCONTRADO': 'Usuário não encontrado.',
            'ITEM_MAL_CONFIGURADO': 'Este item está mal configurado. Contate o suporte.',
            'TIPO_DESCONHECIDO': 'Tipo de item inválido.'
        };

        if (mensagens[error.message]) {
            return res.status(400).json({ status: 'erro', mensagem: mensagens[error.message] });
        }

        console.error('Erro na compra do comércio:', error.message);
        return res.status(500).json({ status: 'erro', mensagem: 'Erro ao processar a compra. Tente novamente.' });
    }
});

const tentativasResgate = new Map();

function resgateLimitado(uid) {
    const agora = Date.now();
    const recentes = (tentativasResgate.get(uid) || []).filter(t => agora - t < 60 * 1000);
    if (recentes.length >= 5) {
        tentativasResgate.set(uid, recentes);
        return true;
    }
    recentes.push(agora);
    tentativasResgate.set(uid, recentes);
    return false;
}

const paraLista = (v) =>
    (Array.isArray(v) ? v : (v ? [v] : []))
        .map(x => String(x).trim())
        .filter(Boolean);

app.post('/api/comercio/resgatar', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const codigo = String(req.body?.codigo || '').trim().toLowerCase();

        if (!codigo || codigo.length > 100 || codigo.includes('/') || /^(\.{1,2}|__.*__)$/.test(codigo)) {
            return res.status(400).json({ status: 'erro', mensagem: 'Código inválido.' });
        }

        if (resgateLimitado(uid)) {
            return res.status(429).json({ status: 'erro', mensagem: 'Muitas tentativas. Aguarde um minuto.' });
        }

        const codRef = db.collection('codiguins').doc(codigo);
        const userRef = db.collection('usuarios').doc(uid);

        const resultado = await db.runTransaction(async (t) => {
            const [codDoc, userDoc] = await Promise.all([t.get(codRef), t.get(userRef)]);

            if (!codDoc.exists) throw new Error('CODIGO_INVALIDO');
            if (!userDoc.exists) throw new Error('USUARIO_NAO_ENCONTRADO');

            const cod = codDoc.data();
            const user = userDoc.data();

            if ((user.codigosResgatados || []).includes(codigo)) {
                throw new Error('JA_RESGATOU');
            }

            const limite = Number(cod.limite) || 0;
            const resgatado = Number(cod.resgatado) || 0;
            if (limite > 0 && resgatado >= limite) throw new Error('ESGOTADO');

            const insigniasUsuario = user.insignias || [];
            const titulosUsuario = user.titulos || [];

            const novasInsignias = [...new Set(paraLista(cod.insignia))]
                .filter(i => !insigniasUsuario.includes(i));
            const novosTitulos = [...new Set(paraLista(cod.titulo))]
                .filter(tt => !titulosUsuario.includes(tt));
            const rt = Math.max(0, Number(cod.valorRT) || 0);

            if (!novasInsignias.length && !novosTitulos.length && rt === 0) {
                throw new Error('NADA_NOVO');
            }

            const saldoAtual = Number(user.resquiciosTempestade?.valorRT) || 0;
            const novoSaldo = saldoAtual + rt;

            const upd = { codigosResgatados: FieldValue.arrayUnion(codigo) };
            if (novasInsignias.length) upd.insignias = FieldValue.arrayUnion(...novasInsignias);
            if (novosTitulos.length) upd.titulos = FieldValue.arrayUnion(...novosTitulos);
            if (rt > 0) upd['resquiciosTempestade.valorRT'] = novoSaldo;

            t.update(userRef, upd);

            const totalResgates = resgatado + 1;
            if (limite > 0 && totalResgates >= limite) {
                t.delete(codRef);
            } else {
                t.update(codRef, { resgatado: totalResgates });
            }

            return {
                novoSaldo,
                recompensas: { insignias: novasInsignias, titulos: novosTitulos, rt }
            };
        });

        return res.json({ status: 'sucesso', ...resultado });
    } catch (error) {
        const mensagens = {
            'CODIGO_INVALIDO': 'Código inválido ou expirado.',
            'USUARIO_NAO_ENCONTRADO': 'Usuário não encontrado.',
            'JA_RESGATOU': 'Você já resgatou este código.',
            'ESGOTADO': 'Este código já atingiu o limite de resgates.',
            'NADA_NOVO': 'Você já possui todas as recompensas deste código.'
        };

        if (mensagens[error.message]) {
            return res.status(400).json({ status: 'erro', mensagem: mensagens[error.message] });
        }

        console.error('Erro ao resgatar código:', error);
        return res.status(500).json({ status: 'erro', mensagem: 'Erro ao processar o código. Tente novamente.' });
    }
});

app.get('/api/busca-usuarios', loginObrigatorio, (req, res) => {
    const q = req.query.q || '';
    if (!q || !cacheComunidade.dados || !cacheComunidade.dados.todosUsuarios) {
        return res.json([]);
    }
    
    const termo = q.toLowerCase();
    
    const resultados = cacheComunidade.dados.todosUsuarios.filter(u => 
        u.username.toLowerCase().includes(termo)
    ).slice(0, 50); 
    
    res.json(resultados);
});

app.get('/perfil/:id', loginObrigatorio, async (req, res) => {
    try {
        const targetId = Buffer.from(req.params.id, 'base64url').toString('utf-8');
        const userDoc = await db.collection('usuarios').doc(targetId).get();
        
        if (!userDoc.exists) {
            return res.redirect('/comunidade');
        }

        const dados = userDoc.data();

        if (dados.publico === true) { 
            const apoiador = dados.apoiador || {};
            const ativo = apoiadorVigente(apoiador);
            const tierNum = tierEfetivo(apoiador);

            const perfil = {
                foto: dados.foto || null,
                nome: dados.username || "Jogador",
                moldura: dados.moldura || 'assets/molduras/molduraVermelha.png',
                titulos: dados.titulos || [],
                tituloAtivo: dados.tituloAtivo || null,
                tituloCor: dados.tituloCor || '#890000',
                tier_original: tierNum,
                titulosPublicos: dados.titulosPublicos || [],
                mensagem: dados.mensagem,
                moldurasPublicas: dados.moldurasPublicas || [],
                likes: dados.likes || [],
                texto_apoio: (dados.email === 'golinho412@gmail.com') ? "Criador" : (ativo && tierNum === 3) ? "Lorde da Tempestade" : (ativo && tierNum === 2) ? "Apóstolo da Tempestade" : ativo ? "Atormentado" : null,
            };

            let homebrewsPublicas = [];
            const mapeamentoTipos = {
                'classes': 'Classe', 'racas': 'Raça', 'origens': 'Origem',
                'divindades': 'Divindade', 'magias': 'Magia',
                'itens': 'Item', 'habilidades': 'Habilidade'
            };

            if (dados.homebrews) {
                Object.keys(dados.homebrews).forEach(categoria => {
                    const hbsCategoria = dados.homebrews[categoria];
                    Object.keys(hbsCategoria).forEach(idHb => {
                        const hb = hbsCategoria[idHb];
                        if (hb.publico === true) {
                            hb.id_hb = idHb;
                            hb.categoria_hb = categoria;
                            hb.tipo = mapeamentoTipos[categoria] || 'Homebrew';
                            hb.autor_nome = perfil.nome; 
                            hb.autor_hashId = req.params.id;
                            homebrewsPublicas.push(hb);
                        }
                    });
                });
            }

            res.render('perfil-publico', { 
                perfil, 
                homebrews: homebrewsPublicas,
                hashIdDestino: req.params.id,
                donoUid: targetId,
                userAtual: req.session.user
            });
        } else {
            res.redirect('/comunidade'); 
        }
    } catch (e) {
        console.error(e);
        res.redirect('/comunidade');
    }
});

app.post('/api/perfil/:hashId/like', loginObrigatorio, async (req, res) => {
    try {
        const meuId = req.session.user;
        const targetId = Buffer.from(req.params.hashId, 'base64url').toString('utf-8'); 

        if (targetId === meuId) {
            return res.status(400).json({ erro: "Você não pode curtir seu próprio perfil." });
        }

        const userRef = db.collection('usuarios').doc(targetId);
        const doc = await userRef.get();
        if (!doc.exists) return res.status(404).json({ erro: "Usuário não encontrado" });

        const likes = doc.data().likes || [];
        const jaCurtiu = likes.includes(meuId);

        if (jaCurtiu) {
            await userRef.update({ likes: FieldValue.arrayRemove(meuId) });
            res.json({ liked: false, count: likes.length - 1 });
        } else {
            await userRef.update({ likes: FieldValue.arrayUnion(meuId) });
            res.json({ liked: true, count: likes.length + 1 });
        }
    } catch (e) {
        res.status(500).json({ erro: e.message });
    }
});

app.post('/api/homebrew/:autorHash/:categoria/:hbId/like', loginObrigatorio, async (req, res) => {
    try {
        const meuId = req.session.user;
        const { autorHash, categoria, hbId } = req.params;
        const autorId = Buffer.from(autorHash, 'base64url').toString('utf-8');

        const userRef = db.collection('usuarios').doc(autorId);
        const doc = await userRef.get();
        if (!doc.exists) return res.status(404).json({ erro: "Autor não encontrado" });

        const hbData = doc.data().homebrews?.[categoria]?.[hbId];
        if (!hbData) return res.status(404).json({ erro: "Homebrew não encontrada" });

        const likes = hbData.likes || [];
        const jaCurtiu = likes.includes(meuId);
        const caminhoHb = `homebrews.${categoria}.${hbId}.likes`;

        if (jaCurtiu) {
            await userRef.update({ [caminhoHb]: FieldValue.arrayRemove(meuId) });
            res.json({ liked: false, count: likes.length - 1 });
        } else {
            await userRef.update({ [caminhoHb]: FieldValue.arrayUnion(meuId) });
            res.json({ liked: true, count: likes.length + 1 });
        }
    } catch (e) {
        res.status(500).json({ erro: e.message });
    }
});

app.post('/copiar-homebrew', loginObrigatorio, async (req, res) => {
    const uid = req.session.user;
    const hb = req.body;
    const categoria = hb.categoria_hb;
    const idNovo = "copy_" + Date.now();

    const userDoc = await db.collection('usuarios').doc(uid).get();
    const userData = userDoc.data();
    const tier = tierEfetivo(userData.apoiador);

    let totalAtual = 0;
        const hbsExistentes = userData.homebrews || {};
        Object.keys(hbsExistentes).forEach(cat => {
            totalAtual += Object.keys(hbsExistentes[cat]).length;
        });

        if (totalAtual >= 30 && tier < 3) {
            return res.status(403).json({ error: 'limite_atingido' });
        }

    try {
        delete hb.id_hb;
        delete hb.categoria_hb;
        delete hb.autor_nome;
        hb.publico = false;

        await db.collection('usuarios').doc(uid).update({
            [`homebrews.${categoria}.${idNovo}`]: hb
        });

        res.sendStatus(200);
    } catch (e) {
        res.status(500).send(e.message);
    }
});

app.get('/homebrews', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const doc = await db.collection('usuarios').doc(uid).get();
        const userData = doc.data();
        let listaHomebrews = [];

        if (doc.exists) {
            const todosHomebrews = doc.data().homebrews || {};
            Object.entries(todosHomebrews).forEach(([categoria, itensDoTipo]) => {
                Object.entries(itensDoTipo).forEach(([chaveId, hbDados]) => {
                    listaHomebrews.push(mapearHomebrew(chaveId, categoria, hbDados, 'usuario'));
                });
            });
        }
        res.render('homebrews', { 
            homebrews: listaHomebrews, 
            total: listaHomebrews.length,
            contexto: 'usuario',
            usuario: {
                tier_original: tierEfetivo(userData.apoiador)
            }
        });
    } catch (error) {
        console.error("Erro ao carregar homebrews:", error);
        res.status(500).send("Erro ao processar sua biblioteca de Homebrews.");
    }
});

app.get('/editar_criar_homebrew/:categoria/:id_doc', loginObrigatorio, async (req, res) => {
    const { categoria, id_doc } = req.params;
    const campanhaId = req.query.campanha;
    
    const { melhoriasDisponiveis, encantamentosDisponiveis } = require('./utils.js');

    const LISTA_PERICIAS = [
        "ACROBACIA+", "ADESTRAMENTO*", "ATLETISMO", "ATUAÇÃO", "CAVALGAR",
        "CONHECIMENTO*", "CURA", "DIPLOMACIA", "ENGANAÇÃO", "FORTITUDE",
        "FURTIVIDADE+", "GUERRA*", "INICIATIVA", "INTIMIDAÇÃO", "INTUIÇÃO",
        "INVESTIGAÇÃO", "JOGATINA*", "LADINAGEM*+", "LUTA", "MISTICISMO*",
        "NOBREZA*", "OFÍCIO*", "PERCEPÇÃO", "PILOTAGEM*", "PONTARIA",
        "REFLEXOS", "RELIGIÃO*", "SOBREVIVÊNCIA", "VONTADE"
    ];

    if (id_doc === 'novo') {
        const { v4: uuidv4 } = require('uuid');
        return res.render('ed-cr-homebrew', {
            hb: null,
            categoria: categoria,
            id_doc: uuidv4(),
            pericias: LISTA_PERICIAS,
            modo: 'criar',
            campanhaId: campanhaId || null,
            melhoriasDisponiveis,      
            encantamentosDisponiveis
        });
    }

    const uid = req.session.user;
    let homebrewData = null;

    if (campanhaId) {
        const campDoc = await db.collection('campanhas').doc(campanhaId).get();
        const dadosCampanha = campDoc.data() || {};
        homebrewData = dadosCampanha.homebrews?.[categoria]?.[id_doc];
    } else {
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dadosUsuario = userDoc.data() || {};
        homebrewData = dadosUsuario.homebrews?.[categoria]?.[id_doc];
    }

    if (!homebrewData) {
        return res.status(404).send("Homebrew não encontrada");
    }

    res.render('ed-cr-homebrew', {
        hb: homebrewData,
        categoria: categoria,
        id_doc: id_doc,
        pericias: LISTA_PERICIAS,
        modo: 'editar',
        melhoriasDisponiveis: melhoriasDisponiveis,
        encantamentosDisponiveis: encantamentosDisponiveis,
        campanhaId: campanhaId || null
    });
});

app.post('/deletar-homebrew/:categoria/:id_doc', loginObrigatorio, async (req, res) => {
    const { categoria, id_doc } = req.params;
    const uid = req.session.user;
    
    const campanhaId = req.query.campanha; 

    try {
        const refAlvo = campanhaId ? db.collection('campanhas').doc(campanhaId) : db.collection('usuarios').doc(uid);
    
        const campoParaRemover = `homebrews.${categoria}.${id_doc}`;
        await refAlvo.update({
            [campoParaRemover]: FieldValue.delete() 
        });

        console.log(`>>> Homebrew ${id_doc} deletada de ${categoria} (${campanhaId ? 'Campanha' : 'Usuário'})`);
        res.status(200).json({ status: "sucesso" });
        
    } catch (error) {
        console.error("Erro ao deletar homebrew:", error);
        res.status(500).json({ erro: error.message });
    }
});

app.post('/salvar-homebrew/:categoria/:id_doc', loginObrigatorio, async (req, res) => {
    try {
        const { melhoriasDisponiveis } = require('./utils.js');
        const { encantamentosDisponiveis } = require('./utils.js');
        console.log("DEBUG FORM:", req.body);
        const uid = req.session.user;
        const formBruto = req.body;
        const { categoria: categoriaAntiga, id_doc } = req.params;
        const novaCat = req.body.nova_categoria;

        const idCampanha = req.query.campanha;

        const tiposHb = {
            'habilidades': 'Habilidade',
            'magias': 'Magia',
            'itens': 'Item',
            'divindades': 'Divindade',
            'racas': 'Raça',
            'classes': 'Classe',
            'origens': 'Origem'
        };

        const tipoFormatado = tiposHb[novaCat] || (novaCat.charAt(0).toUpperCase() + novaCat.slice(1));

        let dados = {
            nome: req.body.nome,
            tipo: tipoFormatado,
            descricao: formBruto.descricao
        };

        if (idCampanha) {
            dados.visivel = formBruto.visivel === 'true';
        } else {
            dados.publico = formBruto.publico === 'true';
        }

        if (novaCat === 'magias') {
            const camposMagia = [
                'circulo', 'escola', 'alcance', 'duracao', 'execucao', 'area',
                'resistencia', 'resistenciaQntd', 'dano1', 'dano2', 'dano3', 
                'efeito', 'tamanho', 'alvo', 'classificacao'
            ];

            const aprimCustos = garantirArray(formBruto['aprimoramento_custo'] || formBruto['aprimoramento_custo[]']);
            const aprimDescs = garantirArray(formBruto['aprimoramento_desc'] || formBruto['aprimoramento_desc[]']);

            dados.aprimoramentos = [];
            for (let i = 0; i < aprimCustos.length; i++) {
                if (aprimCustos[i] && aprimCustos[i].trim()) {
                    dados.aprimoramentos.push({ 
                        custo: aprimCustos[i], 
                        descricao: aprimDescs[i] || '' 
                    });
                }
            }

            camposMagia.forEach(campo => {
                dados[campo] = formBruto[campo];
            });

            camposMagia.forEach(c => {
                const valorSelect = formBruto[c];
                const valorPerso = formBruto[`${c}_personalizada`] || formBruto[`${c}_personalizado`];
                
                let valorParaGravar = (['Outras', 'Outros'].includes(valorSelect) && valorPerso) 
                    ? valorPerso 
                    : valorSelect;

                if (valorParaGravar !== undefined) {
                    dados[c] = valorParaGravar;
                }
            });
        } else if (novaCat === 'itens') {
            const subCategoria = formBruto.categoria;
            dados.categoria = subCategoria;
            dados.equipado = false;
            dados.descricao = formBruto.descricao;
            dados.espaco = parseFloat(formBruto.espaco) || 0;

            const idsMelhorias = garantirArray(formBruto.melhoriasSelecionadas);
            dados.melhorias = melhoriasDisponiveis.filter(m => idsMelhorias.includes(m.id));

            const idsEncantamentos = garantirArray(formBruto.encantamentosSelecionados);
            dados.encantamentos = encantamentosDisponiveis.filter(e => idsEncantamentos.includes(e.id));

            const camposObrigatorios = [];

            const dicionarioCampos = {
                'Armas': [
                    'categoriaArma', 'proposito', 'empunhadura', 'alcance', 'dano', 'danoSecundario', 
                    'tipoDano', 'margemAmeaca', 'multiplicador', 'bonus', 'periciaDiferente', 'somaAtributo'
                ],
                'Armaduras': ['categoriaArmadura', 'bonusDefesa', 'penalidadeArmadura'],
                'Escudos': [
                    'bonusDefesa', 'penalidadeArmadura', 'dano', 'danoSecundario', 
                    'tipoDano', 'margemAmeaca', 'multiplicador', 'bonus', 'periciaDiferente', 'somaAtributo'
                ],
                'Munições': ['quantidade'],
                'Gerais': ['categoriaItem'],
                'Acessórios': []
            };

            const camposEspecificos = dicionarioCampos[subCategoria] || [];
            const todosOsCampos = [...camposObrigatorios, ...camposEspecificos];

            todosOsCampos.forEach(c => {
                const valorSelect = formBruto[c];
                
                const valorPerso = 
                    formBruto[`${c}_personalizada`] || 
                    formBruto[`${c}_personalizado`] || 
                    formBruto['alcanceArma_personalizada'];

                if (['Outras', 'Outros'].includes(valorSelect) && valorPerso) {
                    dados[c] = valorPerso;
                } else {
                    dados[c] = valorSelect;
                }
            });

        } else if (novaCat === 'habilidades') {
            const tagFixa = formBruto.tag;
            const tagEscrita = formBruto.tag_personalizada;
            
            dados.tag = tagFixa === 'Outros' ? tagEscrita : tagFixa;
            dados.descricao = formBruto.descricao;

        } else if (novaCat === 'divindades') {
            dados.tipoDivindade = formBruto.tipoDivindade;
            dados.obrigacoes = formBruto.obrigacoes;
            
            const poderesNomes = garantirArray(formBruto['poder_nome'] || formBruto['poder_nome[]']);
            const poderesDescs = garantirArray(formBruto['poder_desc'] || formBruto['poder_desc[]']);
            
            dados.poderes = [];
            for (let i = 0; i < poderesNomes.length; i++) {
                if (poderesNomes[i] && poderesNomes[i].trim()) {
                    dados.poderes.push({ nome: poderesNomes[i], descricao: poderesDescs[i] });
                }
            }

            const devotosTipos = garantirArray(formBruto['devoto_tipo'] || formBruto['devoto_tipo[]']);
            const devotosNomes = garantirArray(formBruto['devoto_nome'] || formBruto['devoto_nome[]']);
            
            dados.devotos = [];
            for (let i = 0; i < devotosTipos.length; i++) {
                if (devotosNomes[i] && devotosNomes[i].trim()) {
                    dados.devotos.push({ tipo: devotosTipos[i], valor: devotosNomes[i] });
                }
            }
        } else if (novaCat === 'origens') {
            const tipos = garantirArray(formBruto.poder_tipo);
            const nomesForm = garantirArray(formBruto.poder_nome).filter(n => n.trim());
            const descsForm = garantirArray(formBruto.poder_desc).filter(d => d.trim());
            const periciasForm = garantirArray(formBruto.poder_pericia).filter(p => p.trim());
            
            dados.beneficios = [];
            
            tipos.forEach(tipo => {
                const t = tipo.toLowerCase();
                
                if (t === "pericia") {
                    if (periciasForm.length > 0) {
                        const val = periciasForm.shift();
                        dados.beneficios.push({ tipo: 'pericia', valor: val });
                    }
                } else {
                    if (nomesForm.length > 0) {
                        const n = nomesForm.shift();
                        const d = descsForm.length > 0 ? descsForm.shift() : "";
                        dados.beneficios.push({ tipo: 'habilidade', nome: n, descricao: d });
                    }
                }
            });

        } else if (['classes', 'racas'].includes(novaCat)) {
            const nomesHab = garantirArray(formBruto['poder_nome'] || formBruto['poder_nome[]']);
            const descsHab = garantirArray(formBruto['poder_desc'] || formBruto['poder_desc[]']);
            
            dados.habilidades = [];
            for (let i = 0; i < nomesHab.length; i++) {
                if (nomesHab[i] && nomesHab[i].trim()) {
                    dados.habilidades.push({ nome: nomesHab[i], descricao: descsHab[i] });
                }
            }

            if (novaCat === 'classes') {
                dados.vidaInicial = paraInt(formBruto.vidaInicial);
                dados.vidaNivel = paraInt(formBruto.vidaNivel);
                dados.mana = paraInt(formBruto.mana);
                dados.qntPericias = paraInt(formBruto.qntPericias);
                dados.proficiencias = garantirArray(formBruto.proficiencias);
                dados.periciasTreinadas = garantirArray(formBruto.periciasTreinadas);
                dados.periciasOpcionais = garantirArray(formBruto.periciasOpcionais);

                const poderesClasseNomes = garantirArray(formBruto['poder_classe_nome'] || formBruto['poder_classe_nome[]']);
                const poderesClasseDescs = garantirArray(formBruto['poder_classe_desc'] || formBruto['poder_classe_desc[]']);

                dados.poderesClasse = [];
                for (let i = 0; i < poderesClasseNomes.length; i++) {
                    if (poderesClasseNomes[i] && poderesClasseNomes[i].trim()) {
                        dados.poderesClasse.push({ 
                            nome: poderesClasseNomes[i], 
                            descricao: poderesClasseDescs[i] || '' 
                        });
                    }
                }
            }

            if (novaCat === 'racas') {
                const camposRaca = ['deslocamento', 'tamanho'];
                camposRaca.forEach(campo => {
                    dados[campo] = formBruto[campo];
                });
                
                const listaAttrs = ['força', 'destreza', 'constituição', 'inteligência', 'sabedoria', 'carisma'];
                const bonusAtributos = {};
                
                listaAttrs.forEach(attr => {
                    const valor = formBruto[`attr_${attr}`] || 0;
                    const valorInt = parseInt(valor, 10);
                    if (!isNaN(valorInt) && valorInt !== 0) {
                        bonusAtributos[attr] = valorInt;
                    }
                });
                dados.bonusAtributos = bonusAtributos;
            }
        }

        const refAlvo = idCampanha ? db.collection('campanhas').doc(idCampanha) : db.collection('usuarios').doc(uid);
        
        if (novaCat !== categoriaAntiga && id_doc !== 'novo') {
            await refAlvo.update({
                [`homebrews.${categoriaAntiga}.${id_doc}`]: FieldValue.delete(),
                [`homebrews.${novaCat}.${id_doc}`]: dados
            });
        } else {
            await refAlvo.update({
                [`homebrews.${novaCat}.${id_doc}`]: dados
            });
        }

        if (idCampanha) {
            res.redirect(`/homebrews-campanha/${idCampanha}`);
        } else {
            res.redirect('/homebrews');
        }

    } catch (error) {
        console.error("Erro ao salvar homebrew:", error);
        res.status(500).send("Erro ao salvar os dados.");
    }
});

app.get('/novo-personagem', loginObrigatorio, async (req, res) => {
    res.render('novo-personagem');
});

app.get('/personagens', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data() || {};

        const personagemSnapshot = await db.collection('personagens').where('usuario', '==', uid).get();

        let listaPersonagens = [];

        personagemSnapshot.forEach((doc) => { 
            const pgmDados = doc.data();

            let classes = [];
            
            if (pgmDados.classe) {
                classes.push(pgmDados.classe); 
            }
            
            if (pgmDados.multiclasses && pgmDados.multiclasses.length > 0) {
                pgmDados.multiclasses.forEach(c => {
                    classes.push(c.classe);
                });
            }

            listaPersonagens.push({
                id_doc: doc.id,
                nome: pgmDados.nome || 'Sem Nome',
                foto: pgmDados.fotoUrl || '',
                moldura: pgmDados.moldura || 'assets/molduras/molduraVermelha.png',
                raca: pgmDados.raca || '',
                classe: classes.join(', '),
                nivel: pgmDados.nivelPersonagem || '1'
            });
        });

        res.render('personagens', {
            personagens: listaPersonagens,
            total: listaPersonagens.length,
            usuario: {
                tier_original: tierEfetivo(userData.apoiador)
            }
        });
    } catch (error) {
        console.error("Erro ao carregar os personagens:", error);
        res.status(500).send("Erro ao processar seus personagens.");
    }
});

function converterHomebrewsParaArray(mapaHomebrews) {
    let lista = [];
    if (!mapaHomebrews) return lista;

    Object.values(mapaHomebrews).forEach(categoria => {
        if (typeof categoria === 'object' && categoria !== null) {
            Object.entries(categoria).forEach(([chaveId, hb]) => {
                lista.push({ id_doc: hb.id_doc || hb.id || chaveId, ...hb });
            });
        }
    });
    return lista;
}

app.get('/api/livro-oficial/:tipo', (req, res) => {
    const { tipo } = req.params;
    const { 
        magiasRPG, 
        itensRPG, 
        poderesRPG, 
        poderesClassesRPG, 
        habilidadesClassesRPG, 
        poderesRacasRPG, 
        complicacoesRPG 
    } = require('./regras');

    let resultado = [];

    if (tipo === 'Magia') {
        if (magiasRPG) {
            resultado = Object.entries(magiasRPG).map(([nome, dados]) => ({
                id_doc: `livro-magia-${nome}`,
                nome,
                tipo: 'Magia',
                ...dados
            }));
        }
    } 
    else if (tipo === 'Item') {
        if (itensRPG) {
            resultado = Object.entries(itensRPG).map(([nome, dados]) => ({
                id_doc: `livro-item-${nome}`,
                nome,
                tipo: 'Item',
                ...dados
            }));
        }
    } 
    else if (tipo === 'Habilidade') {
        const fontes = [
            { dados: poderesRPG, tag: 'Poder Geral' },
            { dados: poderesClassesRPG, tag: 'Poder de Classe' },
            { dados: habilidadesClassesRPG, tag: 'Habilidade de Classe' },
            { dados: poderesRacasRPG, tag: 'Poder Racial' },
            { dados: complicacoesRPG, tag: 'Complicação' }
        ];

        fontes.forEach(({ dados, tag }) => {
            if (dados) {
                Object.entries(dados).forEach(([nome, info]) => {
                    const desc = typeof info === 'string' ? info : (info.descricao || '');
                    resultado.push({
                        id_doc: `livro-hab-${nome}`,
                        nome,
                        tipo: 'Habilidade',
                        tag: typeof info === 'object' && info.tag ? info.tag : tag,
                        descricao: desc,
                        ...(typeof info === 'object' ? info : {})
                    });
                });
            }
        });
    }

    res.json(resultado);
});

app.get('/personagem/:id', loginObrigatorio, async (req, res) => {
	try{
		const persoId = req.params.id;
		const uid = req.session.user;

		const persoDoc = await db.collection('personagens').doc(persoId).get();
		if(!persoDoc.exists) return res.status(404).send("Personagem não encontrado.");
		const personagem = persoDoc.data();
		personagem.id_doc = persoDoc.id;

        const visibilidade = personagem.visibilidade || 'privado';
        const isCriador = uid && personagem.usuario === uid;
        let isMestre = false;

        let homebrewsCampanha = [];
        if (personagem.campanha && personagem.campanha.trim() !== "") { 
            const campanhaDoc = await db.collection('campanhas').doc(personagem.campanha).get();
            if (campanhaDoc.exists) {
                const dadosCampanha = campanhaDoc.data();
                isMestre = uid && dadosCampanha.mestre.id === uid;
                homebrewsCampanha = converterHomebrewsParaArray(dadosCampanha.homebrews || {});
            }
        }

        let acessoNegado = false;
        let motivoBloqueio = '';

        if (visibilidade === 'privado' && !isCriador) {
            acessoNegado = true;
            motivoBloqueio = 'privado';
        } else if (visibilidade === 'mestre' && !isCriador && !isMestre) {
            acessoNegado = true;
            motivoBloqueio = 'mestre';
        }

        const permissaoEdicao = personagem.permissaoEdicao || 'somente_eu';
        let podeEditar = false;

        if (isCriador) {
            podeEditar = true;
        } else if (permissaoEdicao === 'mestre' && isMestre) {
            podeEditar = true;
        } else if (permissaoEdicao === 'qualquer_um' && uid) {
            podeEditar = true;
        }

        let usuarioData = { cores: [], apoio: [], orgulho: [], insignias: [] };
        let homebrewsUsuario = [];
        if (uid) {
            const viewerDoc = await db.collection('usuarios').doc(uid).get();
            if (viewerDoc.exists) {
                homebrewsUsuario = converterHomebrewsParaArray(viewerDoc.data().homebrews);
            }
        }

        if (personagem.usuario) {
            const userDoc = await db.collection('usuarios').doc(personagem.usuario).get();
            const dados = userDoc.exists ? userDoc.data() : {};

            const insignias = dados.insignias || [];
            const apoiador = dados.apoiador || {};
            const ativo = apoiadorVigente(apoiador);
            const tierNum = tierEfetivo(apoiador);

            const assetsRef = await db.collection('assets').doc('YcQOSbPePDVMkvRgCiff').get();
            let todasMolduras = [];
            
            if (assetsRef.exists) {
                todasMolduras = assetsRef.data().molduras || [];
                todasMolduras = todasMolduras.map(m => m.replace(/\\/g, '/'));
            }

            usuarioData = {
                cores: todasMolduras.filter(m => 
                    !m.includes('molduraT') && 
                    !m.includes('moldura_insignia_') && 
                    !m.includes('moldura_')
                ),
                orgulho: todasMolduras.filter(m => m.includes('moldura_') && !m.includes('moldura_insignia_')),
                apoio: ativo ? todasMolduras.filter(m => {
                    if (!m.includes('molduraT')) return false;
                    const tierM = parseInt(m.split('molduraT')[1][0]);
                    return tierNum >= tierM;
                }) : [],
                insignias: todasMolduras.filter(m => {
                    if (!m.includes('moldura_insignia_')) return false;
                    const nomeInsignia = m.split('moldura_insignia_')[1].replace('.png', '');
                    return insignias.includes(nomeInsignia);
                })
            };
        }

		res.render('personagem-detalhes', {
			personagem,
            usuario: usuarioData,
			userAtual: uid,
            melhoriasDisponiveis,
            encantamentosDisponiveis,
            homebrewsUsuario,    
            homebrewsCampanha,
            podeEditar,
            acessoNegado,
            motivoBloqueio,
            dadosLivro,
		});
	} catch (e) {
		console.error(e);
		res.status(500).send("Erro ao abrir personagem.");
	}
});

async function verificarPermissaoEdicao(persoId, uid) {
    if (!uid) return false;

    const persoDoc = await db.collection('personagens').doc(persoId).get();
    if (!persoDoc.exists) return false;
    
    const personagem = persoDoc.data();
    const permissaoEdicao = personagem.permissaoEdicao || 'somente_eu';
    
    if (personagem.usuario === uid) return true;

    if (permissaoEdicao === 'qualquer_um') return true;

    if (permissaoEdicao === 'mestre' && personagem.campanha) {
        const campanhaDoc = await db.collection('campanhas').doc(personagem.campanha).get();
        if (campanhaDoc.exists && campanhaDoc.data().mestre.id === uid) {
            return true;
        }
    }

    return false;
}

app.post('/api/personagem/:id/duplicar', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const uid = req.session.user;

        const docRef = db.collection('personagens').doc(persoId);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ success: false, message: 'Personagem não encontrado.' });
        }

        const dados = doc.data();
        const isCriador = dados.usuario === uid;

        if (!isCriador) {
            let isMestre = false;
            if (dados.campanha && dados.campanha.trim() !== '') {
                const campanhaDoc = await db.collection('campanhas').doc(dados.campanha).get();
                if (campanhaDoc.exists) {
                    isMestre = campanhaDoc.data().mestre?.id === uid;
                }
            }

            const permissaoEdicao = dados.permissaoEdicao || 'somente_eu';
            const podeEditar = (permissaoEdicao === 'mestre' && isMestre) || (permissaoEdicao === 'qualquer_um');

            if (!podeEditar) {
                return res.status(403).json({ success: false, message: 'Você não tem permissão para duplicar este personagem.' });
            }
        }

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data() || {};
        const tier = tierEfetivo(userData.apoiador);

        const totalSnapshot = await db.collection('personagens').where('usuario', '==', uid).get();
        if (totalSnapshot.size >= 10 && tier < 2) {
            return res.status(400).json({ success: false, message: 'Você atingiu o limite de 10 personagens em sua conta.' });
        }

        const novoPersonagem = {
            ...dados,
            id: undefined,
            usuario: uid,
            nome: isCriador ? `${dados.nome || 'Personagem'} (Cópia)` : `${dados.nome || 'Personagem'}`,
            campanha: "",
        };

        const docCriado = await db.collection('personagens').add(novoPersonagem);

        await docCriado.update({ id: docCriado.id });

        return res.json({ 
            success: true, 
            message: 'Personagem duplicado com sucesso para a sua conta!', 
            novoId: docCriado.id 
        });

    } catch (error) {
        console.error('Erro ao duplicar personagem:', error);
        return res.status(500).json({ success: false, message: 'Erro interno ao duplicar personagem.' });
    }
});

app.post('/api/personagem/:id/rolagem', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const pacoteRolagem = req.body;

        await db.collection('personagens').doc(persoId).update({
            historico: FieldValue.arrayUnion(pacoteRolagem)
        });

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao salvar rolagem no histórico do personagem:", error);
        res.status(500).json({ erro: "Erro ao salvar rolagem no personagem." });
    }
});

app.post('/api/personagem/:id/limpar-historico', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        await db.collection('personagens').doc(persoId).update({ 
            historico: [] 
        });
        
        res.status(200).json({ message: 'Histórico limpo com sucesso!' });
    } catch (error) {
        console.error("Erro ao limpar histórico do personagem:", error);
        res.status(500).json({ error: 'Erro interno ao limpar histórico.' });
    }
});

app.post('/api/personagem/:id/equipar-item', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        const persoRef = db.collection('personagens').doc(persoId);
        const persoDoc = await persoRef.get();
        
        if (!persoDoc.exists) return res.status(404).json({ erro: "Personagem não encontrado." });

        const personagem = persoDoc.data();
        let inventarioItens = personagem.inventario?.itens || {};
        let atualizado = false;

        const { idItem, nomeItem, equipado } = req.body;
        const bate = (it) => idItem ? it.id === idItem : it.nome === nomeItem;

        for (let categoria in inventarioItens) {
            if (categoria === 'ataquesExtras') continue;
            let itens = inventarioItens[categoria];
            const lista = Array.isArray(itens) ? itens : Object.values(itens || {});
            const alvo = lista.find(bate);
            if (alvo) { alvo.equipado = equipado; atualizado = true; break; }
        }

        if (atualizado) {
            await persoRef.update({ 'inventario.itens': inventarioItens });
        }

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao equipar item:", error);
        res.status(500).json({ erro: "Erro interno ao equipar item." });
    }
});

async function atualizarCargaEDefesa(persoRef, personagem, inventarioItens) {
    let cargaAtual = 0;
    const categorias = ['armas', 'armaduras', 'escudos', 'gerais', 'munições', 'acessórios'];

    categorias.forEach(cat => {
        if (Array.isArray(inventarioItens[cat])) {
            inventarioItens[cat].forEach(item => {
                cargaAtual += (parseFloat(item.espaco) || 0);
            });
        }
    });

    let cargaMaxima = personagem.carga?.cargaMaxima || 0;
    let condicoes = personagem.condicoes || [];
    let condicoesAtualizadas = [...condicoes];

    if (cargaAtual > cargaMaxima) {
        if (!condicoesAtualizadas.includes('Sobrecarregado')) {
            condicoesAtualizadas.push('Sobrecarregado');
        }
    } else {
        condicoesAtualizadas = condicoesAtualizadas.filter(c => c !== 'Sobrecarregado');
    }

    let defesaBase = parseInt(personagem.defesa?.defesaBase) || 10;
    let outros = parseInt(personagem.defesa?.bonusOutros) || 0;
    let armadura = 0;
    let escudo = 0;

    if (Array.isArray(inventarioItens['armaduras'])) {
        inventarioItens['armaduras'].forEach(i => {
            if (i.equipado === true || i.equipado === 'true') {
                armadura += (parseInt(i.bonusDefesa) || 0);
            }
        });
    }

    if (Array.isArray(inventarioItens['escudos'])) {
        inventarioItens['escudos'].forEach(i => {
            if (i.equipado === true || i.equipado === 'true') {
                escudo += (parseInt(i.bonusDefesa) || 0);
            }
        });
    }

    let novaDefesa = defesaBase + armadura + escudo + outros;

    await persoRef.update({
        'inventario.itens': inventarioItens,
        'carga.cargaAtual': cargaAtual,
        'condicoes': condicoesAtualizadas,
        'defesa.defesa': novaDefesa
    });
}

app.post('/api/personagem/:id/salvar-equipamento', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const { isEdit, idAntigo, nomeAntigo, tipoAntigo, novoItem } = req.body;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        const persoRef = db.collection('personagens').doc(persoId);
        const persoDoc = await persoRef.get();

        if (!persoDoc.exists) return res.status(404).json({ erro: "Personagem não encontrado." });

        const personagem = persoDoc.data();
        let inventarioItens = personagem.inventario?.itens || {};

        const mapDBKeys = {
            'Armas': 'armas', 'Armaduras': 'armaduras', 'Escudos': 'escudos',
            'Acessórios': 'acessórios', 'Munições': 'munições',
            'Gerais': 'gerais'
        };

        let tipoAntigoDB = mapDBKeys[tipoAntigo] || (tipoAntigo ? tipoAntigo.toLowerCase() : '');
        let novoTipoDB = mapDBKeys[novoItem.dados.tipo] || novoItem.dados.tipo.toLowerCase();

        if (!Array.isArray(inventarioItens[novoTipoDB])) {
            inventarioItens[novoTipoDB] = [];
        }

        if (!novoItem.dados.id) {
            novoItem.dados.id = Date.now().toString();
        }

        if (isEdit && tipoAntigoDB && Array.isArray(inventarioItens[tipoAntigoDB])) {
            inventarioItens[tipoAntigoDB] = inventarioItens[tipoAntigoDB].filter(item => {
                if (idAntigo && item.id) return item.id !== idAntigo;
                return item.nome !== nomeAntigo; 
            });
        }

        novoItem.dados.nome = novoItem.nome;
        inventarioItens[novoTipoDB].push(novoItem.dados);

        await atualizarCargaEDefesa(persoRef, personagem, inventarioItens);

        res.status(200).json({ status: "sucesso" });

    } catch (error) {
        console.error("Erro ao salvar equipamento:", error);
        res.status(500).json({ erro: "Erro ao salvar equipamento." });
    }
});

app.post('/api/personagem/:id/excluir-equipamento', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const { nome, tipo, id } = req.body;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        if (!nome || !tipo) {
            return res.status(400).json({ erro: "Nome e tipo são obrigatórios." });
        }

        const persoRef = db.collection('personagens').doc(persoId);
        const persoDoc = await persoRef.get();

        if (!persoDoc.exists) return res.status(404).json({ erro: "Personagem não encontrado." });

        const personagem = persoDoc.data();
        let inventarioItens = personagem.inventario?.itens || {};

        const mapDBKeys = {
            'Armas': 'armas', 'Armaduras': 'armaduras', 'Escudos': 'escudos',
            'Acessórios': 'acessórios', 'Munições': 'munições', 'Gerais': 'gerais'
        };

        let tipoDB = mapDBKeys[tipo] || tipo.toLowerCase();

        if (Array.isArray(inventarioItens[tipoDB])) {
            const tamanhoOriginal = inventarioItens[tipoDB].length;
            
            inventarioItens[tipoDB] = inventarioItens[tipoDB].filter(item => {
                if (id) return item.id !== id;
                
                return item.nome !== nome;
            });

            if (inventarioItens[tipoDB].length === tamanhoOriginal) {
                return res.status(404).json({ erro: "Item não encontrado no inventário." });
            }
            
            await atualizarCargaEDefesa(persoRef, personagem, inventarioItens);
        } else {
            return res.status(400).json({ erro: "Categoria de item inválida." });
        }

        res.status(200).json({ status: "sucesso" });

    } catch (error) {
        console.error("Erro ao excluir equipamento:", error);
        res.status(500).json({ erro: "Erro ao excluir equipamento." });
    }
});

app.post('/api/personagem/:id/salvar-parceiro', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const parceiro = req.body;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        await db.collection('personagens').doc(persoId).update({
            [`parceiros.${parceiro.id}`]: parceiro
        });

        res.status(200).json({ sucesso: true });
    } catch (error) {
        console.error("Erro ao salvar parceiro:", error);
        res.status(500).json({ erro: "Erro ao salvar o parceiro no banco de dados." });
    }
});

app.post('/api/personagem/:id/excluir-parceiro', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const { idParceiro } = req.body;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        await db.collection('personagens').doc(persoId).update({
            [`parceiros.${idParceiro}`]: FieldValue.delete()
        });

        res.status(200).json({ sucesso: true });
    } catch (error) {
        console.error("Erro ao excluir parceiro:", error);
        res.status(500).json({ erro: "Erro ao excluir o parceiro do banco de dados." });
    }
});

app.delete('/api/personagem/:id/excluir', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }
        
        const persoDoc = await db.collection('personagens').doc(persoId).get();
        if (!persoDoc.exists) {
            return res.status(404).json({ success: false, message: 'Personagem não encontrado.' });
        }

        const personagemData = persoDoc.data();

        if (personagemData.fotoUrl) {
            try {
                const urlObj = new URL(personagemData.fotoUrl);
                
                const pathParts = urlObj.pathname.split('/o/');
                if (pathParts.length > 1) {
                    const encodedFilePath = pathParts[1];
                    const filePath = decodeURIComponent(encodedFilePath); 
                    
                    const bucket = admin.storage().bucket(); 
                    await bucket.file(filePath).delete();
                }
            } catch (fotoErr) {
                console.error('Erro ao excluir foto do storage (Ignorando e excluindo documento):', fotoErr);
            }
        }

        await db.collection('personagens').doc(persoId).delete();

        res.status(200).json({ 
            success: true, 
            message: 'Personagem excluído com sucesso!' 
        });
        
    } catch (error) {
        console.error("Erro ao excluir personagem:", error);
        res.status(500).json({ 
            success: false, 
            message: 'Ocorreu um erro ao excluir o personagem.' 
        });
    }
});

app.post('/api/personagem/:id/atualizar-status', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const dadosParaAtualizar = req.body; 
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        if (dadosParaAtualizar.atualizarPericia) {
            const nomePericia = dadosParaAtualizar.atualizarPericia.nome;
            const dadosPericia = dadosParaAtualizar.atualizarPericia.dados;
            
            await db.collection('personagens').doc(persoId).set({
                pericias: {
                    [nomePericia]: dadosPericia
                }
            }, { merge: true });
            
            return res.status(200).json({ status: "sucesso" });
        }

        const camposPermitidos = [
            'vidaAtual', 'vidaTemp', 'pontosMecanicaAtual', 'pontosMecanicaTemp', 'vida', 'pontosMecanica', 'nivel', 'nivelPersonagem',
            'defesa.bonusOutros', 'defesa.defesa', 'proficiencias', 'condicoes', 
            'resistencias', 'tamanho', 'imunidades',
            'atributos.força', 'atributos.destreza', 'atributos.constituição',
            'atributos.inteligência', 'atributos.sabedoria', 'atributos.carisma',
            'nome', 'deslocamento', 'pontosExp', 'anotacoes', 'historia', 'descricao',
            'magia.atributoChaveInfo.atributoChave', 'magia.atributoChaveInfo.bonusExtra', 
            'magia.atributoChaveInfo.modificador', 'carga.cargaExtra', 'carga.cargaMaxima',
            'inventario.tibares', 'inventario.tibaresCobre', 'inventario.tibaresOuro', 'visibilidade', 'permissaoEdicao', 'usaHomebrew', 'multiclasses'
        ];
        const updates = {};

        for (let campo in dadosParaAtualizar) {
            if (camposPermitidos.includes(campo)) {
                updates[campo] = dadosParaAtualizar[campo];
            }
        }

        if (Object.keys(updates).length > 0) {
            await db.collection('personagens').doc(persoId).update(updates);
        }

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar status dinâmico:", error);
        res.status(500).json({ erro: "Erro ao atualizar banco." });
    }
});

const SEP_CAMINHO = '\u001f';

function montarArgsUpdate(campos) {
    const args = [];
    for (const [chave, valor] of Object.entries(campos)) {
        const v = valor === null ? FieldValue.delete() : valor;
        const caminho = chave.includes(SEP_CAMINHO)
            ? new FieldPath(...chave.split(SEP_CAMINHO))
            : chave;
        args.push(caminho, v);
    }
    return args;
}

app.post('/personagem/:id/atualizar-multiplos', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const camposParaAtualizar = req.body.campos;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        if (!camposParaAtualizar || Object.keys(camposParaAtualizar).length === 0) {
            return res.status(400).json({ erro: "Nenhum campo fornecido para atualização." });
        }

        const [primeiro, ...resto] = montarArgsUpdate(camposParaAtualizar);
        await db.collection('personagens').doc(persoId).update(primeiro, ...resto);

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar múltiplos campos:", error);
        res.status(500).json({ erro: "Erro ao atualizar banco." });
    }
});

app.post('/api/personagem/:id/upload-foto', loginObrigatorio, async (req, res) => {
    try {
        const persoId = req.params.id;
        const uid = req.session.user;

        if (!req.files || !req.files.foto) {
            return res.status(400).json({ status: 'erro', mensagem: 'Nenhuma imagem foi enviada.' });
        }

        const file = req.files.foto;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ status: 'erro', mensagem: 'Você não tem permissão para editar este personagem.' });
        }

        const configDoc = await db.collection('configuracoes_globais').doc('puHYRajKWdwYNIibRTsi').get();
        const userDoc = await db.collection('usuarios').doc(uid).get();

        let travaAtiva = true;
        if (configDoc.exists && configDoc.data().travaImagens !== undefined) {
            travaAtiva = configDoc.data().travaImagens;
        }

        const dadosUser = userDoc.exists ? userDoc.data() : {};
        const apoiador = dadosUser.apoiador || {};
        const eApoiador = apoiadorVigente(apoiador);
        const tier = tierEfetivo(apoiador);

        if (travaAtiva && (!eApoiador || tier < 1)) {
            return res.status(403).json({ 
                status: 'erro',
                mensagem: 'O upload de fotos para personagens está temporariamente restrito a apoiadores do Catarse (Tier 1+).' 
            });
        }

        const processedBuffer = await sharp(file.data)
            .resize(500, 500, {
                fit: 'cover',
                position: 'center'
            })
            .jpeg({ quality: 80 })
            .toBuffer();

        const fileName = `personagens/${persoId}.jpg`;
        const blob = bucket.file(fileName);
        const accessToken = uuid();

        const blobStream = blob.createWriteStream({
            metadata: {
                contentType: 'image/jpeg',
                metadata: {
                    firebaseStorageDownloadTokens: accessToken
                }
            },
            public: true,
            resumable: false
        });

        blobStream.on('error', (err) => {
            console.error('Erro no Storage Stream:', err);
            return res.status(500).json({ status: 'erro', mensagem: 'Erro ao enviar imagem ao armazenamento.' });
        });

        blobStream.on('finish', async () => {
            const encodedPath = encodeURIComponent(fileName);
            const baseUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodedPath}?alt=media&token=${accessToken}`;
            
            const urlComCacheBuster = `${baseUrl}&t=${Date.now()}`;

            try {
                await db.collection('personagens').doc(persoId).update({
                    fotoUrl: urlComCacheBuster
                });

                return res.status(200).json({ status: 'sucesso', url: urlComCacheBuster });
            } catch (firestoreError) {
                console.error('Erro ao atualizar Firestore pós-upload:', firestoreError);
                return res.status(500).json({ status: 'erro', mensagem: 'Imagem enviada, mas falha ao salvar no banco.' });
            }
        });

        blobStream.end(processedBuffer);

    } catch (error) {
        console.error("Erro no upload do personagem:", error);
        return res.status(500).json({ status: 'erro', mensagem: 'Erro interno ao processar a imagem.' });
    }
});

app.post('/api/personagem/:id/editar-ataque-extra', loginObrigatorio, async (req, res) => {
    try {
        const { ataqueAntigo, ataqueNovo } = req.body;
        const persoId = req.params.id;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        const docRef = db.collection('personagens').doc(persoId);
        const docSnap = await docRef.get();

        if (!docSnap.exists) {
            return res.status(404).json({ erro: "Personagem não encontrado." });
        }

        const dados = docSnap.data();
        let ataquesExtras = (dados.inventario && dados.inventario.itens && dados.inventario.itens.ataquesExtras) || [];

        const index = ataquesExtras.findIndex(a => a.nome === ataqueAntigo.nome);

        if (index !== -1) {
            ataquesExtras[index] = ataqueNovo;
        } else {
            ataquesExtras.push(ataqueNovo);
        }

        await docRef.update({
            'inventario.itens.ataquesExtras': ataquesExtras
        });

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao editar ataque extra:", error);
        res.status(500).json({ erro: "Erro ao atualizar banco." });
    }
});

app.post('/api/personagem/:id/excluir-ataque-extra', loginObrigatorio, async (req, res) => {
    try {
        const { nomeParaExcluir } = req.body;
        const persoId = req.params.id;
        const uid = req.session.user;

        const temPermissao = await verificarPermissaoEdicao(persoId, uid);
        if (!temPermissao) {
            return res.status(403).json({ erro: "Você não tem permissão para editar este personagem." });
        }

        const docRef = db.collection('personagens').doc(persoId);
        const docSnap = await docRef.get();

        if (!docSnap.exists) {
            return res.status(404).json({ erro: "Personagem não encontrado." });
        }

        const dados = docSnap.data();
        let ataquesExtras = (dados.inventario && dados.inventario.itens && dados.inventario.itens.ataquesExtras) || [];

        const novaListaAtaques = ataquesExtras.filter(a => a.nome !== nomeParaExcluir);

        await docRef.update({
            'inventario.itens.ataquesExtras': novaListaAtaques
        });

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao excluir ataque extra:", error);
        res.status(500).json({ erro: "Erro ao excluir do banco." });
    }
});

app.post('/api/campanha/:id/rolagem', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const pacoteRolagem = req.body;

        await db.collection('campanhas').doc(campId).update({
            historicoRolagens: FieldValue.arrayUnion(pacoteRolagem)
        });

        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao salvar rolagem no histórico da campanha:", error);
        res.status(500).json({ erro: "Erro ao salvar rolagem." });
    }
});

app.get('/campanhas', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data() || {};

        const mestreQuery = db.collection('campanhas').where('mestre.id', '==', uid).get();
        const jogadorQuery = db.collection('campanhas').where(`jogadores.${uid}.id`, '==', uid).get();
        const [mestreSnapshot, jogadorSnapshot] = await Promise.all([mestreQuery, jogadorQuery]);

        let campanhasMap = new Map();

        const processarDoc = (doc) => {
            if (!campanhasMap.has(doc.id)) {
                const cpDados = doc.data();
                const mapaJogadores = cpDados.jogadores || {};
                const quantidadeJogadores = Object.keys(mapaJogadores).length;
                
                campanhasMap.set(doc.id, {
                    id_doc: doc.id,
                    convite: cpDados.convite || 'Inválido',
                    nome: cpDados.nome || 'Sem nome',
                    senha: cpDados.senha || 'Inválido',
                    descricao: cpDados.descricao || '',
                    id: cpDados.id || '',
                    jogadores: cpDados.jogadores || {},
                    isMestre: cpDados.mestre.id === uid,
                    qtdJogadores: quantidadeJogadores,
                    capa: cpDados.fotoUrl || '/background.jpg',
                });
            }
        };

        mestreSnapshot.forEach(processarDoc);
        jogadorSnapshot.forEach(processarDoc);

        const listaCampanhas = Array.from(campanhasMap.values());
        const total = listaCampanhas.length;

        res.render('campanhas', { 
            campanhas: listaCampanhas, 
            total: total ,
            usuario: {
                tier_original: tierEfetivo(userData.apoiador)
            }
        });

    } catch (error) {
        console.error("Erro ao carregar campanhas:", error);
        res.status(500).send("Erro ao processar suas Campanhas.");
    }
});

app.get('/campanha/:id', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const uid = req.session.user;

        const campDoc = await db.collection('campanhas').doc(campId).get();
        if (!campDoc.exists) return res.status(404).send("Campanha não encontrada.");
        const campanha = campDoc.data();
        campanha.id_doc = campDoc.id;

        const personagensSnapshot = await db.collection('personagens').where('campanha', '==', campId).get();
        let listaPersonagens = [];
        
        let idsParaBuscar = Object.keys(campanha.jogadores || {});

        if (campanha.mestre && campanha.mestre.id && !idsParaBuscar.includes(campanha.mestre.id)) {
            idsParaBuscar.push(campanha.mestre.id);
        }

        personagensSnapshot.forEach(doc => {
            const p = doc.data();
            listaPersonagens.push({ id: doc.id, ...p });
            if (!idsParaBuscar.includes(p.usuario)) idsParaBuscar.push(p.usuario);
        });

        let dadosUsuarios = {};
        if (idsParaBuscar.length > 0) {
            const usersSnap = await db.collection('usuarios').where('__name__', 'in', idsParaBuscar).get();
            usersSnap.forEach(u => {
                let userData = u.data();
                userData.hashId = Buffer.from(u.id).toString('base64url');
                userData.apoiadorVigente = apoiadorVigente(userData.apoiador);
                userData.tierEfetivo = tierEfetivo(userData.apoiador);
               dadosUsuarios[u.id] = userData;
            });
        }

        res.render('campanha-detalhes', { 
            campanha, 
            personagens: listaPersonagens, 
            usuarios: dadosUsuarios,
            userAtual: uid
        });
    } catch (e) {
        console.error(e);
        res.status(500).send("Erro ao abrir campanha.");
    }
});

app.post('/api/campanha/:id/remover_personagem/:persId', loginObrigatorio, async (req, res) => {
    try {
        const persId = req.params.persId;
        await db.collection('personagens').doc(persId).update({
            campanha: ""
        });
        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error(e);
        res.status(500).json({ status: 'erro' });
    }
});

app.post('/api/campanha/:id/remover_jogador/:jogId', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const jogId = req.params.jogId;
        
        const { FieldValue } = require('firebase-admin/firestore');
        
        const campoJogador = `jogadores.${jogId}`;
        
        await db.collection('campanhas').doc(campId).update({
            [campoJogador]: FieldValue.delete()
        });
        
        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error("Erro ao remover jogador:", e);
        res.status(500).json({ status: 'erro' });
    }
});

app.post('/api/campanha/:id/entrar', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        
        const userId = typeof req.session?.user === 'string' ? req.session.user : (req.session?.user?.id || req.session?.userId);
        
        if (!userId || typeof userId !== 'string') {
            console.error("ERRO: userId indefinido. Estrutura da sessão:", req.session);
            return res.status(401).json({ status: 'erro', mensagem: 'Sessão inválida. Faça login novamente.' });
        }

        const campRef = db.collection('campanhas').doc(campId);
        const campDoc = await campRef.get();

        if (!campDoc.exists) {
            return res.status(404).json({ status: 'erro', mensagem: 'Campanha não encontrada.' });
        }

        const campanha = campDoc.data();
        const jogadoresAtuais = campanha.jogadores || {};

        const mestreId = campanha.mestre?.id || (typeof campanha.mestre === 'string' ? campanha.mestre : null);
        
        if (mestreId === userId) {
            return res.status(400).json({ status: 'erro', mensagem: 'Você já é o Mestre desta campanha!' });
        }

        if (jogadoresAtuais[userId]) {
            return res.status(400).json({ status: 'erro', mensagem: 'Você já está participando desta campanha!' });
        }

        let mestreTier = 0;
        if (mestreId) {
            const mestreDoc = await db.collection('usuarios').doc(mestreId).get();
            if (mestreDoc.exists) {
                mestreTier = tierEfetivo(mestreDoc.data().apoiador);
            }
        }

        const qtdJogadores = Object.keys(jogadoresAtuais).length;
        if (qtdJogadores >= 6 && mestreTier < 2) {
            return res.status(400).json({ 
                status: 'erro', 
                mensagem: 'A Campanha já está cheia! O Mestre pode apoiar o projeto com o Tier 2 para ter mais vagas!).' 
            });
        }

        const userDoc = await db.collection('usuarios').doc(userId).get();
        let nomeParaSalvar = 'Usuário Desconhecido';
        
        if (userDoc.exists) {
            const userData = userDoc.data();
            nomeParaSalvar = userData.username || userData.nome || req.session?.nome || 'Usuário';
        } else {
            nomeParaSalvar = req.session?.nome || 'Usuário';
        }

        const campoJogador = `jogadores.${userId}`;
        await campRef.update({
            [campoJogador]: {
                id: userId,
                nome: nomeParaSalvar
            }
        });

        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error("Erro na rota de entrar na campanha:", e);
        res.status(500).json({ status: 'erro', mensagem: 'Falha no servidor ao processar o convite.' });
    }
});

app.get('/editar_criar_campanha/:id_doc', loginObrigatorio, async (req, res) => {
    const { id_doc } = req.params;
    const uid = req.session.user;

    if (id_doc === 'novo') {
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data();
        const apoiadorData = userData.apoiador || {};
        const tierUsuario = tierEfetivo(apoiadorData);

        const configDoc = await db.collection('configuracoes_globais').doc('puHYRajKWdwYNIibRTsi').get();
        let travaImagens = true;
    
        if (configDoc.exists) {
            travaImagens = configDoc.data().travaImagens;
        }

        return res.render('ed-cr-campanha', {
            campanha: null,
            id_doc: 'novo',
            modo: 'criar',
            tier: tierUsuario,
            travaImagens: travaImagens
        });
    }

    try {
        const campDoc = await db.collection('campanhas').doc(id_doc).get();
        
        if (!campDoc.exists) return res.status(404).send("Campanha não encontrada");
        
        const campanhaData = campDoc.data();

        if (campanhaData.mestre.id !== uid) {
            return res.status(403).send("Apenas o mestre pode editar esta campanha.");
        }

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data();
        const apoiadorData = userData.apoiador || {};
        const tierUsuario = tierEfetivo(apoiadorData);

        const configDoc = await db.collection('configuracoes_globais').doc('puHYRajKWdwYNIibRTsi').get();
        let travaImagens = true;
    
        if (configDoc.exists) {
            travaImagens = configDoc.data().travaImagens;
        }

        res.render('ed-cr-campanha', {
            campanha: campanhaData,
            id_doc: id_doc,
            modo: 'editar',
            tier: tierUsuario,
            travaImagens: travaImagens
        });
    } catch (error) {
        res.status(500).send("Erro ao carregar campanha.");
    }
});

app.get('/escudo_mestre/:id', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const uid = req.session.user;

        const campDoc = await db.collection('campanhas').doc(campId).get();
        if (!campDoc.exists) return res.status(404).send("Campanha não encontrada.");
        const campanha = campDoc.data();
        campanha.id_doc = campDoc.id;

        const personagensSnapshot = await db.collection('personagens').where('campanha', '==', campId).get();
        let listaPersonagens = [];
        
        let idsParaBuscar = Object.keys(campanha.jogadores || {});

        if (campanha.mestre && campanha.mestre.id && !idsParaBuscar.includes(campanha.mestre.id)) {
            idsParaBuscar.push(campanha.mestre.id);
        }

        personagensSnapshot.forEach(doc => {
            const p = doc.data();
            listaPersonagens.push({ id: doc.id, ...p });
            if (!idsParaBuscar.includes(p.usuario)) idsParaBuscar.push(p.usuario);
        });

        let dadosUsuarios = {};
        if (idsParaBuscar.length > 0) {
            const usersSnap = await db.collection('usuarios').where('__name__', 'in', idsParaBuscar).get();
            usersSnap.forEach(u => {
                let userData = u.data();
                userData.hashId = Buffer.from(u.id).toString('base64url');
                userData.apoiadorVigente = apoiadorVigente(userData.apoiador);
                userData.tierEfetivo = tierEfetivo(userData.apoiador);
               dadosUsuarios[u.id] = userData;
            });
        }

        res.render('escudo-mestre', { 
            campanha, 
            personagens: listaPersonagens, 
            usuarios: dadosUsuarios,
            userAtual: uid
        });
    } catch (e) {
        console.error(e);
        res.status(500).send("Erro ao abrir o escudo do mestre.");
    }
});

app.post('/escudo_mestre/:id/rolar', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const novaRolagem = req.body; 
        await db.collection('campanhas').doc(campId).update({
            historicoRolagens: admin.firestore.FieldValue.arrayUnion(novaRolagem)
        });
        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error(e);
        res.status(500).json({ status: 'erro' });
    }
});

app.post('/escudo_mestre/:id/resetar_historico', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        await db.collection('campanhas').doc(campId).update({
            historicoRolagens: [] 
        });
        res.json({ status: 'sucesso' });
    } catch (e) {
        res.status(500).json({ status: 'erro' });
    }
});

app.post('/salvar_campanha', loginObrigatorio, async (req, res) => {
    try {
        const { id_doc, nome, descricao, fotoUrlExistente } = req.body;
        const uid = req.session.user;

        const userDoc = await db.collection('usuarios').doc(uid).get();
        const userData = userDoc.data() || {};

        let finalId = id_doc;
        let fotoUrlFinal = fotoUrlExistente || "";

        if (id_doc === 'novo') {
            const novaCampanha = {
                nome: nome,
                descricao: descricao || "",
                anotacoes: "",    
                homebrews: {},        
                jogadores: {},      
                fotoUrl: "", 
                mestre: {
                    id: uid,
                    nome: userData.username
                }
            };
            const novaCampRef = await db.collection('campanhas').add(novaCampanha);
            finalId = novaCampRef.id;
            await novaCampRef.update({ id: finalId });
        }

        const configDoc = await db.collection('configuracoes_globais').doc('puHYRajKWdwYNIibRTsi').get();
        let travaImagens = true;
        
        if (configDoc.exists) {
            travaImagens = configDoc.data().travaImagens;
        }

        const isTier1 = tierEfetivo(userData.apoiador) >= 1;
        
        const permiteUpload = !travaImagens || isTier1;
        
        if (permiteUpload && req.files && req.files.fotoCampanha && req.files.fotoCampanha.name) {
            const file = req.files.fotoCampanha;
            
            if (id_doc !== 'novo' && fotoUrlExistente && fotoUrlExistente.includes('firebasestorage')) {
                try {
                    const nomeArquivoAntigo = decodeURIComponent(fotoUrlExistente.split('/o/')[1].split('?')[0]);
                    await admin.storage().bucket().file(nomeArquivoAntigo).delete();
                } catch (e) { console.error("Erro ao deletar foto antiga:", e.message); }
            }

            const extensao = file.name.split('.').pop() || 'png';
            const fileName = `campanhas/${finalId}_${Date.now()}.${extensao}`;
            const fileUpload = admin.storage().bucket().file(fileName);

            await fileUpload.save(file.data, { metadata: { contentType: file.mimetype } });
            
            fotoUrlFinal = `https://firebasestorage.googleapis.com/v0/b/${admin.storage().bucket().name}/o/${encodeURIComponent(fileName)}?alt=media`;
        }

        const campRef = db.collection('campanhas').doc(finalId);

        if (id_doc !== 'novo') {
            const campCheck = await campRef.get();
            if (!campCheck.exists) return res.status(404).send("Campanha não encontrada.");
            if (campCheck.data().mestre.id !== uid) return res.status(403).send("Acesso negado.");
        }

        await campRef.update({
            nome: nome || "Sem Nome",
            descricao: descricao || "",
            fotoUrl: fotoUrlFinal
        });

        res.redirect(`/campanha/${finalId}`);

    } catch (error) {
        console.error("Erro no salvamento da campanha:", error);
        res.status(500).send("Erro interno ao salvar os dados da campanha.");
    }
});

app.post('/excluir-campanha/:id', loginObrigatorio, async (req, res) => {
    try {
        const idCamp = req.params.id;
        const uid = req.session.user;
        const campRef = db.collection('campanhas').doc(idCamp);
        const doc = await campRef.get();

        if (!doc.exists) return res.status(404).json({ erro: "Campanha não encontrada" });
        if (doc.data().mestre.id !== uid) return res.status(403).json({ erro: "Não autorizado" });

        const dados = doc.data();
        const batch = db.batch();

        if (dados.fotoUrl && dados.fotoUrl.includes('firebasestorage')) {
            try {
                const fileName = decodeURIComponent(dados.fotoUrl.split('/o/')[1].split('?')[0]);
                await admin.storage().bucket().file(fileName).delete();
            } catch (e) {
                console.error("Erro ao deletar arquivo do storage:", e.message);
            }
        }

        const personagensSnapshot = await db.collection('personagens').where('campanha', '==', idCamp).get();
        personagensSnapshot.forEach(pDoc => {
            batch.update(pDoc.ref, { campanha: '' });
        });

        batch.delete(campRef);
        await batch.commit();

        res.json({ status: "sucesso" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: error.message });
    }
});

app.post('/sair-campanha/:id', loginObrigatorio, async (req, res) => {
    try {
        const idCamp = req.params.id;
        const uid = req.session.user;
        const batch = db.batch();

        const campRef = db.collection('campanhas').doc(idCamp);
        batch.update(campRef, {
            [`jogadores.${uid}`]: FieldValue.delete()
        });

        const personagemQuery = await db.collection('personagens')
            .where('usuario', '==', uid)
            .where('campanha', '==', idCamp)
            .get();

        personagemQuery.forEach(pDoc => {
            batch.update(pDoc.ref, { campanha: '' });
        });

        await batch.commit();
        res.json({ status: "sucesso" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: error.message });
    }
});

app.get('/api/meus_personagens', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
 
        const snapshot = await db.collection('personagens')
            .where('usuario', '==', uid)
            .get();
 
        const personagens = snapshot.docs
            .map(doc => {
                const d = doc.data();
                return {
                    id: doc.id,
                    nome: d.nome || 'Sem nome',
                    classe: d.classe || '',
                    raca: d.raca || '',
                    campanha: d.campanha || ''
                };
            })
            .filter(p => String(p.campanha).trim() === '');
 
        res.status(200).json(personagens);
    } catch (error) {
        console.error('Erro ao buscar personagens:', error);
        res.status(500).json({ error: 'Erro interno ao buscar seus personagens.' });
    }
});
 
app.post('/api/campanha/:idCampanha/adicionar_personagem/:idPersonagem', loginObrigatorio, async (req, res) => {
    try {
        const { idCampanha, idPersonagem } = req.params;
        const uid = req.session.user;
 
        const [campDoc, persoDoc] = await Promise.all([
            db.collection('campanhas').doc(idCampanha).get(),
            db.collection('personagens').doc(idPersonagem).get()
        ]);
 
        if (!campDoc.exists) {
            return res.status(404).json({ error: 'Campanha não encontrada.' });
        }
        if (!persoDoc.exists) {
            return res.status(404).json({ error: 'Personagem não encontrado.' });
        }
 
        const campanha = campDoc.data();
        const personagem = persoDoc.data();
 
        if (personagem.usuario !== uid) {
            return res.status(403).json({ error: 'Você não tem permissão para alterar este personagem.' });
        }
 
        const ehMestre = campanha.mestre?.id === uid;
        const ehJogador = !!(campanha.jogadores && campanha.jogadores[uid]);
        if (!ehMestre && !ehJogador) {
            return res.status(403).json({ error: 'Você precisa participar da campanha para adicionar um personagem.' });
        }
 
        if (personagem.campanha && String(personagem.campanha).trim() !== '') {
            return res.status(400).json({ error: 'Este personagem já está em uma campanha.' });
        }
 
        const jaTemNaCampanha = await db.collection('personagens')
            .where('usuario', '==', uid)
            .where('campanha', '==', idCampanha)
            .limit(1)
            .get();

        if (!jaTemNaCampanha.empty) {
            return res.status(400).json({ error: 'Você já tem um personagem nesta campanha.' });
        }

        await persoDoc.ref.update({ campanha: idCampanha });
 
        res.status(200).json({ message: 'Personagem vinculado à campanha com sucesso.' });
    } catch (error) {
        console.error('Erro ao adicionar personagem à campanha:', error);
        res.status(500).json({ error: 'Erro interno ao vincular o personagem.' });
    }
});

app.get('/homebrews-campanha/:id', loginObrigatorio, async (req, res) => {
    try {
        const idCampanha = req.params.id;        
        const doc = await db.collection('campanhas').doc(idCampanha).get();
        let listaHomebrews = [];

        if (doc.exists) {
            const todosHomebrews = doc.data().homebrews || {};
            Object.entries(todosHomebrews).forEach(([categoria, itensDoTipo]) => {
                Object.entries(itensDoTipo).forEach(([chaveId, hbDados]) => {
                    listaHomebrews.push(mapearHomebrew(chaveId, categoria, hbDados, 'campanha'));
                });
            });
        }
        res.render('homebrews', { 
            homebrews: listaHomebrews, 
            total: listaHomebrews.length,
            contexto: 'campanha',
            campanhaId: idCampanha
        });
    } catch (error) {
        console.error("Erro ao carregar homebrews:", error);
        res.status(500).send("Erro ao processar sua biblioteca de Homebrews.");
    }
});

app.get('/api/minhas-homebrews', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const doc = await db.collection('usuarios').doc(uid).get();
        let lista = [];
        if (doc.exists) {
            const hbs = doc.data().homebrews || {};
            Object.entries(hbs).forEach(([categoria, itens]) => {
                Object.entries(itens).forEach(([chaveId, hbDados]) => {
                    lista.push(mapearHomebrew(chaveId, categoria, hbDados, 'usuario'));
                });
            });
        }
        res.json(lista);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar homebrews pessoais' });
    }
});

app.get('/api/minhas-campanhas-mestre', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const snapshot = await db.collection('campanhas').where('mestre.id', '==', uid).get();
        let campanhas = [];
        snapshot.forEach(doc => {
            campanhas.push({ id: doc.id, nome: doc.data().nome || 'Sem Nome' });
        });
        res.json(campanhas);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar campanhas' });
    }
});

app.get('/api/homebrews-campanha/:id/json', loginObrigatorio, async (req, res) => {
    try {
        const idCampanha = req.params.id;
        const doc = await db.collection('campanhas').doc(idCampanha).get();
        let lista = [];
        if (doc.exists) {
            const hbs = doc.data().homebrews || {};
            Object.entries(hbs).forEach(([categoria, itens]) => {
                Object.entries(itens).forEach(([chaveId, hbDados]) => {
                    lista.push(mapearHomebrew(chaveId, categoria, hbDados, 'campanha'));
                });
            });
        }
        res.json(lista);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar homebrews da campanha' });
    }
});

app.post('/api/transferir-homebrew', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const { hbId, categoria, destino, campDestino, campOrigem } = req.body;
        
        let docOrigem;
        if (campOrigem) {
            docOrigem = await db.collection('campanhas').doc(campOrigem).get();
        } else {
            docOrigem = await db.collection('usuarios').doc(uid).get();
        }

        if (!docOrigem.exists) return res.status(404).json({ erro: 'Origem não encontrada' });
        
        const dadosOrigem = docOrigem.data();
        const hbParaCopiar = dadosOrigem.homebrews?.[categoria]?.[hbId];
        if (!hbParaCopiar) return res.status(404).json({ erro: 'Homebrew não encontrada' });

        const novoId = "import_" + Date.now();
        const copia = { ...hbParaCopiar };
        
        delete copia.id_hb;
        delete copia.categoria_hb;
        delete copia.autor_nome;
        delete copia.autor_hashId;
        
        if (destino === 'campanha') {
            copia.visivel = false;
        } else {
            copia.publico = false; 
        }

        if (destino === 'usuario') {
            const userDoc = await db.collection('usuarios').doc(uid).get();
            const userData = userDoc.data();
            const tier = tierEfetivo(userData.apoiador);
            
            let totalAtual = 0;
            const hbsExistentes = userData.homebrews || {};
            Object.keys(hbsExistentes).forEach(cat => {
                totalAtual += Object.keys(hbsExistentes[cat]).length;
            });

            if (totalAtual >= 30 && tier < 3) {
                return res.status(403).json({ error: 'limite_atingido' });
            }
        }

        let refDestino = destino === 'campanha' 
            ? db.collection('campanhas').doc(campDestino) 
            : db.collection('usuarios').doc(uid);

        await refDestino.update({
            [`homebrews.${categoria}.${novoId}`]: copia
        });

        res.json({ status: 'sucesso' });
    } catch (error) {
        console.error("Erro ao transferir homebrew cruzada:", error);
        res.status(500).json({ erro: 'Erro interno ao transferir' });
    }
});

app.post('/api/sortear_rt', async (req, res) => {
    try {
        const userId = typeof req.session?.user === 'string' ? req.session.user : (req.session?.user?.id || req.session?.userId);
        if (!userId) {
            console.log('🛑 ERRO: Usuário não autenticado tentou sortear.');
            return res.status(401).json({ error: 'Não autenticado' });
        }

        console.log(`[RT Sorteio] Iniciando sorteio para o usuário: ${userId}`);

        const userRef = db.collection('usuarios').doc(userId);
        const userDoc = await userRef.get();
        
        if (!userDoc.exists) {
            console.log('🛑 ERRO: Documento do usuário não encontrado.');
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }

        const data = userDoc.data() || {};
        
        const apoiador = data.apoiador || 0; 
        const tier = typeof tierEfetivo === 'function' ? tierEfetivo(apoiador) : 0;

        const rtDb = data.resquiciosTempestade || {};
        const rtData = {
            valorRT: rtDb.valorRT || 0,
            hojeGanho: rtDb.hojeGanho || 0,
            ultimaData: rtDb.ultimaData || ''
        };

        const dataBrasilia = new Date().toLocaleString("en-CA", { timeZone: "America/Sao_Paulo" }).split(',')[0];

        if (rtData.ultimaData !== dataBrasilia) {
            rtData.hojeGanho = 0;
            rtData.ultimaData = dataBrasilia;
        }

        const limites = { 0: 50, 1: 60, 2: 70, 3: 80 };
        const multiplicadores = { 0: 1.0, 1: 1.2, 2: 1.6, 3: 2.0 };
        const limiteDiario = limites[tier] || 50;
        const multiplicador = multiplicadores[tier] || 1.0;

        console.log(`[RT Sorteio] Ganhos de hoje: ${rtData.hojeGanho}/${limiteDiario}`);

        if (rtData.hojeGanho >= limiteDiario) {
            console.log(`[RT Sorteio] 🛑 BARRADO: Limite diário atingido.`);
            return res.status(200).json({ status: 'limite', message: 'Limite diário atingido.' });
        }

        const opcoes = [
            {'pts': 1, 'peso': 10, 'chance': 80},
            {'pts': 2, 'peso': 9, 'chance': 70},
            {'pts': 3, 'peso': 8, 'chance': 60},
            {'pts': 4, 'peso': 7, 'chance': 50},
            {'pts': 5, 'peso': 6, 'chance': 40},
            {'pts': 6, 'peso': 5, 'chance': 30},
            {'pts': 7, 'peso': 4, 'chance': 20},
            {'pts': 8, 'peso': 3, 'chance': 15},
            {'pts': 9, 'peso': 2, 'chance': 10},
            {'pts': 10, 'peso': 1, 'chance': 5}
        ];

        const totalPeso = opcoes.reduce((sum, op) => sum + op.peso, 0);
        let rndPeso = Math.floor(Math.random() * totalPeso);
        let opcaoEscolhida = opcoes[0];
        let acumulado = 0;

        for (let op of opcoes) {
            acumulado += op.peso;
            if (rndPeso < acumulado) {
                opcaoEscolhida = op;
                break;
            }
        }

        console.log(`[RT Sorteio] 🎲 Opção em jogo: ${opcaoEscolhida.pts} RT (Chance: ${opcaoEscolhida.chance}%)`);

        const tentativa = Math.floor(Math.random() * 100) + 1;
        if (tentativa > opcaoEscolhida.chance) {
            console.log(`[RT Sorteio] 💨 FALHOU: Sorteou ${tentativa}, precisava ser <= ${opcaoEscolhida.chance}.`);
            return res.status(200).json({ status: 'falhou', message: 'Não ganhou dessa vez.' });
        }

        let ganhoFinal = Math.floor(opcaoEscolhida.pts * multiplicador);
        if (ganhoFinal < 1) ganhoFinal = 1;

        if (rtData.hojeGanho + ganhoFinal > limiteDiario) {
            ganhoFinal = limiteDiario - rtData.hojeGanho;
        }

        console.log(`[RT Sorteio] ✅ SUCESSO: Ganhou +${ganhoFinal} RT (Multiplicador: ${multiplicador}x)`);

        await userRef.set({
            resquiciosTempestade: {
                valorRT: (rtData.valorRT || 0) + ganhoFinal,
                hojeGanho: rtData.hojeGanho + ganhoFinal,
                ultimaData: dataBrasilia
            }
        }, { merge: true });

        return res.status(200).json({
            status: 'sucesso',
            ganho: ganhoFinal,
            novoTotal: (rtData.valorRT || 0) + ganhoFinal
        });

    } catch (error) {
        console.error('🛑 ERRO GRAVE ao sortear RT:', error);
        res.status(500).json({ error: 'Erro interno no sorteio.' });
    }
});

async function carregarCampanhaMembro(campId, uid) {
    const doc = await db.collection('campanhas').doc(campId).get();
    if (!doc.exists) return { erro: 404 };

    const campanha = doc.data();
    const ehMestre = campanha.mestre?.id === uid;
    const ehJogador = !!(campanha.jogadores && campanha.jogadores[uid]);

    if (!ehMestre && !ehJogador) return { erro: 403 };
    return { campanha, ehMestre };
}

function recorteHud(id, p) {
    const itens = p.inventario?.itens || {};
    const lista = (v) => Array.isArray(v) ? v : Object.values(v || {});
    const equipados = (v) => lista(v)
        .filter((i) => i && (i.equipado === true || String(i.equipado).toLowerCase() === 'true'))
        .map((i) => ({ equipado: true, bonusDefesa: i.bonusDefesa }));

    return {
        id,
        usuario: p.usuario || '',
        nome: p.nome || 'Personagem',
        fotoUrl: p.fotoUrl || '',
        moldura: p.moldura || 'assets/molduras/molduraVermelha.png',
        raca: p.raca || '',
        classe: p.classe || '',
        multiclasses: (p.multiclasses || []).map((m) => ({ classe: m.classe })),
        nivelPersonagem: p.nivelPersonagem || 1,
        vida: p.vida, vidaAtual: p.vidaAtual, vidaTemp: p.vidaTemp,
        pontosMecanica: p.pontosMecanica,
        pontosMecanicaAtual: p.pontosMecanicaAtual,
        pontosMecanicaTemp: p.pontosMecanicaTemp,
        deslocamento: p.deslocamento,
        condicoes: p.condicoes || [],
        atributos: p.atributos || {},
        defesa: { bonusOutros: p.defesa?.bonusOutros },
        inventario: { itens: { armaduras: equipados(itens.armaduras), escudos: equipados(itens.escudos) } }
    };
}

async function buscarPersonagemMesa(campId, uid) {
    const snap = await db.collection('personagens')
        .where('usuario', '==', uid)
        .where('campanha', '==', campId)
        .limit(1)
        .get();
    return snap.empty ? null : recorteHud(snap.docs[0].id, snap.docs[0].data());
}

app.get('/mesa/:id', loginObrigatorio, acessoDeveloper, async (req, res) => {
    try {
        const campId = req.params.id;
        const uid = req.session.user;

        const r = await carregarCampanhaMembro(campId, uid);
        if (r.erro === 404) return res.status(404).send('Campanha não encontrada.');
        if (r.erro) return res.status(403).send('Você não participa desta campanha.');

        const token = await admin.auth().createCustomToken(uid, { mesa: campId });
        const personagem = r.ehMestre ? null : await buscarPersonagemMesa(campId, uid);

        const bootstrap = JSON.stringify({
            campId,
            uid,
            ehMestre: r.ehMestre,
            config: { ...res.locals.config_js, databaseURL: process.env.APP_DATABASE_URL },
            token,
            personagem
        }).replace(/</g, '\\u003c');

        res.set('Cache-Control', 'no-store');
        res.render('mesa', {
            campId,
            campanhaNome: r.campanha.nome || 'Campanha',
            bootstrap
        });
    } catch (e) {
        console.error('Erro ao abrir a mesa:', e);
        res.status(500).send('Erro ao abrir a mesa.');
    }
});

const CATEGORIAS_MESA = ['mapas', 'personagens', 'animais', 'veiculos', 'objetos'];

app.post('/api/campanha/:id/mesa/imagem', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const uid = req.session.user;

        const r = await carregarCampanhaMembro(campId, uid);
        if (r.erro === 404) return res.status(404).json({ status: 'erro', mensagem: 'Campanha não encontrada.' });
        if (r.erro) return res.status(403).json({ status: 'erro', mensagem: 'Você não participa desta campanha.' });

        const categoria = String(req.body?.categoria || 'objetos');
        if (!CATEGORIAS_MESA.includes(categoria)) {
            return res.status(400).json({ status: 'erro', mensagem: 'Categoria inválida.' });
        }
        if (categoria === 'mapas' && !r.ehMestre) {
            return res.status(403).json({ status: 'erro', mensagem: 'Só o mestre adiciona mapas.' });
        }

        const file = req.files?.imagem;
        if (!file || !file.mimetype?.startsWith('image/')) {
            return res.status(400).json({ status: 'erro', mensagem: 'Envie um arquivo de imagem.' });
        }
        if (file.data.length > 6 * 1024 * 1024) {
            return res.status(413).json({ status: 'erro', mensagem: 'A imagem passa de 6 MB.' });
        }

        const { data, info } = await sharp(file.data)
            .rotate()
            .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 82 })
            .toBuffer({ resolveWithObject: true });

        const arquivo = `mesa/${campId}/${uuid()}.webp`;
        const accessToken = uuid();

        await bucket.file(arquivo).save(data, {
            resumable: false,
            metadata: {
                contentType: 'image/webp',
                metadata: { firebaseStorageDownloadTokens: accessToken }
            }
        });

        const src = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(arquivo)}?alt=media&token=${accessToken}`;

        const modeloRef = db.collection('campanhas').doc(campId).collection('modelos').doc();
        await modeloRef.set({
            src,
            arquivo,
            categoria,
            w: info.width,
            h: info.height,
            dono: uid,
            criadoEm: FieldValue.serverTimestamp()
        });

        res.json({ status: 'sucesso', id: modeloRef.id, src, categoria, w: info.width, h: info.height });
    } catch (e) {
        console.error('Erro no upload da mesa:', e);
        res.status(500).json({ status: 'erro', mensagem: 'Erro ao processar a imagem.' });
    }
});

app.post('/api/campanha/:id/mesa/modelos/:modeloId/remover', loginObrigatorio, async (req, res) => {
    try {
        const { id: campId, modeloId } = req.params;
        const uid = req.session.user;

        const r = await carregarCampanhaMembro(campId, uid);
        if (r.erro) return res.status(r.erro).json({ status: 'erro', mensagem: 'Sem acesso a esta campanha.' });

        const campRef = db.collection('campanhas').doc(campId);
        const modeloRef = campRef.collection('modelos').doc(modeloId);
        const snap = await modeloRef.get();
        if (!snap.exists) return res.json({ status: 'sucesso' });

        const modelo = snap.data();
        if (!r.ehMestre && modelo.dono !== uid) {
            return res.status(403).json({ status: 'erro', mensagem: 'Você não pode excluir este modelo.' });
        }

        const copias = await campRef.collection('mesa').where('modeloId', '==', modeloId).get();
        for (let i = 0; i < copias.docs.length; i += 400) {
            const lote = db.batch();
            copias.docs.slice(i, i + 400).forEach((d) => lote.delete(d.ref));
            await lote.commit();
        }

        try {
            if (modelo.arquivo && modelo.arquivo.startsWith(`mesa/${campId}/`)) {
                await bucket.file(modelo.arquivo).delete({ ignoreNotFound: true });
            }
        } catch (e) {
            console.error('Erro ao apagar arquivo do modelo:', e.message);
        }

        await modeloRef.delete();
        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error('Erro ao remover modelo da mesa:', e);
        res.status(500).json({ status: 'erro', mensagem: 'Erro ao remover o modelo.' });
    }
});

app.post('/api/campanha/:id/mesa/:tokenId/remover', loginObrigatorio, async (req, res) => {
    try {
        const { id: campId, tokenId } = req.params;
        const uid = req.session.user;

        const r = await carregarCampanhaMembro(campId, uid);
        if (r.erro) return res.status(r.erro).json({ status: 'erro', mensagem: 'Sem acesso a esta campanha.' });

        const tokenRef = db.collection('campanhas').doc(campId).collection('mesa').doc(tokenId);
        const snap = await tokenRef.get();
        if (!snap.exists) return res.json({ status: 'sucesso' });

        const token = snap.data();
        const ehDono = token.dono === uid;
        if (!r.ehMestre && !(ehDono && token.travado !== true)) {
            return res.status(403).json({ status: 'erro', mensagem: 'Você não pode excluir esta imagem.' });
        }

        if (!token.modeloId) {
            try {
                const m = String(token.src || '').match(/\/o\/([^?]+)/);
                const caminho = m ? decodeURIComponent(m[1]) : null;
                if (caminho && caminho.startsWith(`mesa/${campId}/`)) {
                    await bucket.file(caminho).delete({ ignoreNotFound: true });
                }
            } catch (e) {
                console.error('Erro ao apagar imagem antiga da mesa no Storage:', e.message);
            }
        }

        await tokenRef.delete();
        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error('Erro ao remover imagem da mesa:', e);
        res.status(500).json({ status: 'erro', mensagem: 'Erro ao remover a imagem.' });
    }
});

app.get('/api/campanha/:id/mesa/personagem', loginObrigatorio, async (req, res) => {
    try {
        const r = await carregarCampanhaMembro(req.params.id, req.session.user);
        if (r.erro) return res.status(r.erro).json(null);
        res.set('Cache-Control', 'no-store');
        res.json(await buscarPersonagemMesa(req.params.id, req.session.user));
    } catch (e) {
        console.error('Erro ao buscar personagem da mesa:', e);
        res.status(500).json(null);
    }
});

app.get('/api/campanha/:id/mesa/painel', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const uid = req.session.user;
        const r = await carregarCampanhaMembro(campId, uid);
        if (r.erro) return res.status(r.erro).json(null);
        res.set('Cache-Control', 'no-store');

        if (r.ehMestre) {
            const snap = await db.collection('personagens').where('campanha', '==', campId).get();
            const ids = [...new Set(snap.docs.map((d) => d.data().usuario).filter(Boolean))];
            const nomes = {};
            await Promise.all(ids.map(async (id) => {
                const u = await db.collection('usuarios').doc(id).get();
                nomes[id] = u.exists ? (u.data().username || '') : '';
            }));
            return res.json({
                ehMestre: true,
                historico: r.campanha.historicoRolagens || [],
                dadosPersonalizados: r.campanha.dadosPersonalizados || [],
                anotacoes: r.campanha.anotacoes || '',
                personagens: snap.docs.map((d) => ({
                    ...recorteHud(d.id, d.data()),
                    jogador: nomes[d.data().usuario] || ''
                }))
            });
        }

        const snap = await db.collection('personagens')
            .where('usuario', '==', uid).where('campanha', '==', campId).limit(1).get();
        if (snap.empty) return res.json({ ehMestre: false, historico: [] });
        res.json({ ehMestre: false, historico: snap.docs[0].data().historico || [] });
    } catch (e) {
        console.error('Erro ao buscar painel da mesa:', e);
        res.status(500).json(null);
    }
});

app.post('/api/campanha/:id/mesa/mestre/:acao', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const r = await carregarCampanhaMembro(campId, req.session.user);
        if (r.erro) return res.status(r.erro).json({ status: 'erro' });
        if (!r.ehMestre) return res.status(403).json({ status: 'erro', mensagem: 'Só o mestre pode fazer isso.' });

        const ref = db.collection('campanhas').doc(campId);
        const b = req.body || {};
        const dado = (d) => ({ nome: String(d?.nome || '').trim().slice(0, 60), expr: String(d?.expr || '').trim().slice(0, 100) });

        switch (req.params.acao) {
            case 'dado-add': {
                const d = dado(b);
                if (!d.nome || !d.expr) return res.status(400).json({ status: 'erro' });
                await ref.update({ dadosPersonalizados: FieldValue.arrayUnion(d) });
                break;
            }
            case 'dado-remover':
                await ref.update({ dadosPersonalizados: FieldValue.arrayRemove(dado(b)) });
                break;
            case 'dado-editar': {
                const novo = dado(b.novo);
                if (!novo.nome || !novo.expr) return res.status(400).json({ status: 'erro' });
                await ref.update({ dadosPersonalizados: FieldValue.arrayRemove(dado(b.antigo)) });
                await ref.update({ dadosPersonalizados: FieldValue.arrayUnion(novo) });
                break;
            }
            case 'anotacoes':
                await ref.update({ anotacoes: String(b.texto || '').slice(0, 100000) });
                break;
            case 'limpar-historico':
                await ref.update({ historicoRolagens: [] });
                break;
            default:
                return res.status(404).json({ status: 'erro' });
        }
        res.json({ status: 'sucesso' });
    } catch (e) {
        console.error('Erro na ação do mestre na mesa:', e);
        res.status(500).json({ status: 'erro' });
    }
});

module.exports = app;