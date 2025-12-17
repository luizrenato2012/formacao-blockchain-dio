/**
*  essa implementacao difere da original pois o endereços geradoss nao eram reconhecidos nos sites de bitcoins explorer da testnet
*  obrigando-se a gerar endereços da testnet v3 com a lib iny-secp256k1'
*/

// Importando as dependências (Certifique-se de ter instalado: npm install bitcoinjs-lib bip32 bip39 tiny-secp256k1)
const bip32 = require('bip32')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')
const ecc = require('tiny-secp256k1');

// Inicializando o BIP32 com a biblioteca secp256k1
const { BIP32Factory } = bip32;
const bip32Instance = BIP32Factory(ecc)

// Definir a rede Testnet
const network = bitcoin.networks.testnet

//derivação de carteiras HD
// Derivação BIP84 para Native SegWit (tb1...)
// m / purpose' / coin_type' / account' / change / address_index
const path = `m/84'/1'/0'/0/0`; 

//criando o mnemonic para a seed (palavras de senha)
let mnemonic = bip39.generateMnemonic();
const seed = bip39.mnemonicToSeedSync(mnemonic);

//criando a raiz da cartiera HD
let root = bip32Instance.fromSeed(seed, network);

//criando uma conta - par pvt-pub keys
let account = root.derivePath(path);
// Gerar o endereço Native SegWit (Bech32)
let btcAddress = bitcoin.payments.p2wpkh({
    pubkey: account.publicKey,
    network: network
}).address;

console.log("Carteira gerada")
console.log("Endereço (Bech32):", btcAddress) // Começará com 'tb1'
console.log("Chave privada (WIF):", account.toWIF())
console.log("Seed:", mnemonic)
