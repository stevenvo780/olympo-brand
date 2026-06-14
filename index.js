/**
 * @olympo/brand — brand metadata + asset path helpers.
 * SVG assets live alongside this file; consumers can also import them directly:
 *   import symbol from "@olympo/brand/symbol.svg";
 */
const path = require("path");

const brand = {
  name: "Olympo",
  legalName: "Olympo Systems",
  tagline: "El Olimpo de tu negocio",
  taglines: [
    "El Olimpo de tu negocio.",
    "Un solo Olimpo para vender, operar y crecer.",
    "Todo tu negocio, a la altura de los dioses.",
  ],
  domain: "olympo.app",
  colors: { primary: "#0B8A8F", accent: "#FF5A2B", ink: "#0A1622", aqua: "#2DCBD1" },
  fonts: { display: "Sora", sans: "Inter", mono: "JetBrains Mono" },
  assets: {
    symbol: path.join(__dirname, "symbol.svg"),
    wordmark: path.join(__dirname, "wordmark.svg"),
    wordmarkDark: path.join(__dirname, "wordmark-dark.svg"),
    favicon: path.join(__dirname, "favicon.svg"),
  },
  // The Olympo pantheon — each product is a Greek deity by function.
  // `key` is the stable technical id; `god` is the public name; `aka` the legacy name.
  products: [
    { key: "graf", god: "Hermes", aka: "Graf", line: "Comercial", domain: "comercio", star: true },
    { key: "emw", god: "Iris", aka: "EMW", line: "Comercial", domain: "mensajería WhatsApp", star: true },
    { key: "meravuelta", god: "Talaria", aka: "Mera Vuelta", line: "Operación", domain: "logística / entregas" },
    { key: "sinergia", god: "Talanton", aka: "Sinergia POS", line: "Operación", domain: "punto de venta / caja" },
    { key: "fiar", god: "Pistis", aka: "Fiar", line: "Facturación", domain: "crédito / cartera" },
    { key: "hub", god: "Nous", aka: "HubCentral", line: "Infra", domain: "orquestador", internal: true },
    { key: "apisigo", god: "Logos", aka: "ApiSigo", line: "Conector", domain: "facturación electrónica" },
    { key: "apisoftia", god: "Mnemosyne", aka: "ApiSoftia", line: "Conector", domain: "CRM / memoria" },
    { key: "comercial", god: "Peitho", aka: "Comercial", line: "Marketing", domain: "persuasión / contenido" },
    { key: "automatizacion", god: "Talos", aka: "Automatización", line: "Operación", domain: "automatización / RPA" },
  ],
};

module.exports = brand;
module.exports.default = brand;
