const emojis = require("./emojis");

function injectEmojis(text) {
  let result = text;

  for (const key in emojis) {
    const regex = new RegExp(`\\[${key}\\]`, "g");
    result = result.replace(regex, emojis[key]);
  }

  return result;
}

module.exports = injectEmojis;