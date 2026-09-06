const { FieldValue } = require("firebase-admin/firestore");
const axios = require("axios");

async function aplicarBeneficiosTier1(db, uid) {
    const userRef = db.collection("usuarios").doc(uid);

    await userRef.update({
        insignias: FieldValue.arrayUnion("apoiador"),
        titulos: FieldValue.arrayUnion("Herói da Tempestade")
    });
}

async function aplicarBeneficiosTier2(db, uid) {
    const userRef = db.collection("usuarios").doc(uid);

    const snapshot = await userRef.get();

    if (!snapshot.exists) {
        throw new Error("Usuário não encontrado.");
    }

    const dados = snapshot.data();

    const insignias = dados.insignias || [];

    const pcsombra = [
        "pcsombra1",
        "pcsombra2",
        "pcsombra3"
    ];

    const disponiveis = pcsombra.filter(
        moldura => !insignias.includes(moldura)
    );

    if (disponiveis.length === 0) {
        return null;
    }

    const escolhida =
        disponiveis[Math.floor(Math.random() * disponiveis.length)];

    await userRef.update({
        insignias: FieldValue.arrayUnion(escolhida)
    });

    return escolhida;
}


async function aplicarBeneficiosTier3(db, uid) {
    const userRef = db.collection("usuarios").doc(uid);

    await userRef.update({
        insignias: FieldValue.arrayUnion(
            "pcsombra1",
            "pcsombra2",
            "pcsombra3"
        )
    });
}

async function aplicarBeneficiosApoiador(db, uid, tier) {
    tier = Number(tier);

    if (tier < 1 || tier > 3) {
        throw new Error(`Tier inválido: ${tier}`);
    }

    await aplicarBeneficiosTier1(db, uid);

    let pcsombraRecebida = null;

    if (tier >= 2) {
        pcsombraRecebida =
            await aplicarBeneficiosTier2(db, uid);
    }

    if (tier >= 3) {
        await aplicarBeneficiosTier3(db, uid);
    }

    return {
        tier,
        pcsombraRecebida
    };
}

async function aplicarCargoDiscord(discordId, tier) {
    if (!discordId) return;

    const cargoPorTier = {
        '1': process.env.DISCORD_CARGO_TIER1_ID,
        '2': process.env.DISCORD_CARGO_TIER2_ID,
        '3': process.env.DISCORD_CARGO_TIER3_ID
    };

    const cargoId = cargoPorTier[String(tier)];
    if (!cargoId) {
        console.warn(`[Discord] Nenhum cargo configurado para tier ${tier}`);
        return;
    }

    try {
        await axios.put(
            `https://discord.com/api/guilds/${process.env.DISCORD_GUILD_ID}/members/${discordId}/roles/${cargoId}`,
            {},
            { headers: { Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}` } }
        );
        console.log(`[Discord] Cargo aplicado: ${discordId} → tier ${tier}`);
    } catch (error) {
        console.error('[Discord] Erro ao aplicar cargo:', error.response?.data || error.message);
    }
}

module.exports = {
    aplicarBeneficiosTier1,
    aplicarBeneficiosTier2,
    aplicarBeneficiosTier3,
    aplicarBeneficiosApoiador,
    aplicarCargoDiscord
};