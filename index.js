const { Telegraf } = require("telegraf");

// ⚠️ استبدل هذا بالتوكن الخاص بك
const BOT_TOKEN = "8878495104:AAHqtB3bbNMoaDomdg_nz5falwthr6Wmf0c";

const bot = new Telegraf(BOT_TOKEN);

// ═══════════ معلوماتك (غيّرها) ═══════════
const OWNER = {
    name: "Acard",
    fiverr: "https://fiverr.com/acardkoat",
    telegram: "@ACARDLKING"
};

// ═══════════ /start ═══════════
bot.start((ctx) => {
    ctx.reply(
        `👋 Welcome to ${ctx.botInfo.first_name}!\n\n` +
        `I'm a demo bot showcasing all the services I can build for you.\n\n` +
        `📋 /services - See what I offer\n` +
        `📞 /contact - Hire me on Fiverr`
    );
});

// ═══════════ /help ═══════════
bot.help((ctx) => {
    ctx.reply(
        `📋 Commands:\n\n` +
        `/start - Welcome\n` +
        `/services - All services\n` +
        `/groups - Group management bots\n` +
        `/download - Media downloader bots\n` +
        `/games - Game bots\n` +
        `/economy - Economy bots\n` +
        `/about - About me\n` +
        `/contact - Hire me\n` +
        `/ping - Speed test`
    );
});

// ═══════════ /services ═══════════
bot.command("services", (ctx) => {
    ctx.reply(
        `🛠 Services I Can Build:\n\n` +
        `1. Group Management Bots — /groups\n` +
        `2. Media Downloader Bots — /download\n` +
        `3. Game Bots — /games\n` +
        `4. Economy System Bots — /economy\n` +
        `5. Custom Utility Bots — /utility\n\n` +
        `📞 Ready? /contact`
    );
});

// ═══════════ /groups ═══════════
bot.command("groups", (ctx) => {
    ctx.reply(
        `👥 Group Management Bots\n\n` +
        `✅ Anti-spam & auto-delete\n` +
        `✅ Ban / Kick / Mute members\n` +
        `✅ Member statistics & activity tracking\n` +
        `✅ Scheduled messages & announcements\n` +
        `✅ Custom rules & welcome messages\n\n` +
        `💰 Starting from $15\n📞 /contact to order`
    );
});

// ═══════════ /download ═══════════
bot.command("download", (ctx) => {
    ctx.reply(
        `📥 Media Downloader Bots\n\n` +
        `✅ YouTube to MP3\n` +
        `✅ YouTube / TikTok / Instagram video download\n` +
        `✅ Pinterest / Instagram image download\n` +
        `✅ File converter\n\n` +
        `💰 Starting from $15\n📞 /contact to order`
    );
});

// ═══════════ /games ═══════════
bot.command("games", (ctx) => {
    ctx.reply(
        `🎮 Game Bots\n\n` +
        `✅ Slot machine & betting\n` +
        `✅ Quiz & trivia\n` +
        `✅ Dice / roulette / number guess\n` +
        `✅ Leaderboard & achievements\n` +
        `✅ RPG / adventure games\n\n` +
        `💰 Starting from $25\n📞 /contact to order`
    );
});

// ═══════════ /economy ═══════════
bot.command("economy", (ctx) => {
    ctx.reply(
        `💰 Economy System Bots\n\n` +
        `✅ Virtual currency & banking\n` +
        `✅ Transfer / daily bonus / salary\n` +
        `✅ Shop with custom items\n` +
        `✅ Leaderboard & wealth rankings\n` +
        `✅ Loot boxes & rewards\n\n` +
        `💰 Starting from $30\n📞 /contact to order`
    );
});

// ═══════════ /utility ═══════════
bot.command("utility", (ctx) => {
    ctx.reply(
        `🔧 Custom Utility Bots\n\n` +
        `✅ Weather bot\n` +
        `✅ To-do list bot\n` +
        `✅ URL shortener bot\n` +
        `✅ Poll / voting bot\n` +
        `✅ Reminder / alarm bot\n` +
        `✅ AI chat bot\n\n` +
        `💰 Starting from $15\n📞 /contact to order`
    );
});

// ═══════════ /about ═══════════
bot.command("about", (ctx) => {
    ctx.reply(
        `👤 About Me\n\n` +
        `Name: ${OWNER.name}\n` +
        `Specialty: Telegram & Discord Bot Development\n` +
        `Experience: Facebook, Telegram, Discord\n` +
        `Status: 🟢 Available\n\n` +
        `📞 /contact to hire me`
    );
});

// ═══════════ /contact ═══════════
bot.command("contact", (ctx) => {
    ctx.reply(
        `📞 Hire Me on Fiverr\n\n` +
        `🔗 ${OWNER.fiverr}\n\n` +
        `Or Telegram:\n📩 ${OWNER.telegram}`
    );
});

// ═══════════ /ping ═══════════
bot.command("ping", (ctx) => {
    const start = Date.now();
    ctx.reply("🏓 Pong!").then(() => {
        const ms = Date.now() - start;
        ctx.reply(`⚡ ${ms}ms`);
    });
});

// ═══════════ ردود تلقائية ═══════════
bot.hears(["hi", "hello", "hey"], (ctx) => {
    ctx.reply(`👋 Hello ${ctx.from.first_name}! Type /services to see what I offer.`);
});

bot.hears("fiverr", (ctx) => {
    ctx.reply(`🔗 My Fiverr: ${OWNER.fiverr}`);
});

bot.hears("price", (ctx) => {
    ctx.reply("💰 Prices range from $15 to $50 depending on complexity. /services for details.");
});

// ═══════════ تشغيل ═══════════
bot.launch();
console.log("🤖 Bot is running!");
