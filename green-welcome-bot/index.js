
require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once("ready", () => {
  console.log(`GREEN BOT ONLINE: ${client.user.tag}`);
});

// THÀNH VIÊN THAM GIA SERVER
client.on("guildMemberAdd", async (member) => {
  try {
    const channel = await member.guild.channels.fetch(
      process.env.WELCOME_CHANNEL_ID
    );

    if (!channel || !channel.isTextBased()) return;

    const embed = new EmbedBuilder()
      .setColor("#9B4DFF")
      .setDescription(
        `Welcome ${member} đã tới **${member.guild.name}!**`
      )
      .setImage(process.env.WELCOME_IMAGE_URL)
      .setThumbnail(member.user.displayAvatarURL())
      .setTimestamp();

    await channel.send({
      embeds: [embed]
    });

    console.log(`WELCOME: ${member.user.tag}`);
  } catch (error) {
    console.error("WELCOME ERROR:", error);
  }
});

// THÀNH VIÊN RỜI SERVER
client.on("guildMemberRemove", async (member) => {
  try {
    const channel = await member.guild.channels.fetch(
      process.env.GOODBYE_CHANNEL_ID
    );

    if (!channel || !channel.isTextBased()) return;

    const embed = new EmbedBuilder()
      .setColor("#9B4DFF")
      .setDescription(
        `User ${member.user} đã rời **${member.guild.name}**`
      )
      .setThumbnail(member.user.displayAvatarURL())
      .setTimestamp();

    await channel.send({
      embeds: [embed]
    });

    console.log(`GOODBYE: ${member.user.tag}`);
  } catch (error) {
    console.error("GOODBYE ERROR:", error);
  }
});

client.login(process.env.DISCORD_TOKEN);
