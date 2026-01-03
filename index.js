require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const frases = require("./frases");
const getCharacterResponse = require("./ai-openai");
const injectEmojis = require("./injectEmojis");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const PREFIX = process.env.PREFIX || "!";

client.once("ready", () => {
  console.log(`🤖 Bot conectado como ${client.user.tag}`);
});

client.on("messageCreate", async message => {
  if (message.author.bot) return;

  /* ============
     COMANDOS
     ============ */
  if (message.content.startsWith(PREFIX)) {
    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "frase") {
      if (frases.length === 0) {
        return message.channel.send("No quedaron palabras en el tintero…");
      }

      const frase = frases[Math.floor(Math.random() * frases.length)];
      return message.channel.send(frase);
    }

    return;
  }

  /* ============
     IA PERSONAJE
     ============ */
  if (message.mentions.has(client.user)) {
    try {
      await message.channel.sendTyping();

      const respuestaIA = await getCharacterResponse(message.content);
      const respuestaFinal = injectEmojis(respuestaIA);

      await message.reply(respuestaFinal);

    } catch (error) {
      console.error("Error IA:", error);
      message.reply("Las palabras se perdieron en el ruido de la ciudad…");
    }
  }
});

client.login(process.env.TOKEN);