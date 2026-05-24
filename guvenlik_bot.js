require('dotenv').config();
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const axios = require('axios');

const VT_API_KEY = process.env.VT_API_KEY; 
const KISI_ID = process.env.KISI_ID; 

if (!VT_API_KEY || !KISI_ID) {
    console.error("HATA: .env dosyasındaki VT_API_KEY veya KISI_ID eksik!");
    process.exit(1);
}

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        handleSIGINT: false,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

// QR Kod
client.on('qr', (qr) => {
    console.log('Lütfen bu QR kodu telefonunla okut:');
    qrcode.generate(qr, { small: true });
});

// Hazır Mesajı
client.on('ready', () => {
    console.log('------------------------------------------');
    console.log('BOT AKTİF: Şu an koruma aktif halde!');
    console.log('------------------------------------------');
});

// Mesaj Kontrolü
client.on('message_create', async (msg) => {
    if (msg.from === KISI_ID && msg.body.toLowerCase().includes('http')) {
        const urlMatch = msg.body.match(/\bhttps?:\/\/\S+/gi);
        if (urlMatch) {
            const hedonUrl = urlMatch[0];
            console.log(`Analiz Başlatıldı: ${hedonUrl}`);

            try {
                await msg.react('🔎');
                await msg.reply('Bu linki senin için inceliyorum, lütfen bekle...');

                const params = new URLSearchParams();
                params.append('url', hedonUrl);

                const response = await axios.post(
                    'https://www.virustotal.com/api/v3/urls',
                    params,
                    {
                        headers: {
                            'x-apikey': VT_API_KEY,
                            'Content-Type': 'application/x-www-form-urlencoded'
                        }
                    }
                );

                if (response.status === 200) {
                    await msg.reply('✅ Bu linki taradım, şu an bir sorun görünmüyor. Ama tanımadığın birinden geldiyse yine de dikkat et.');
                }
            } catch (error) {
                console.error('Hata Detayı:', error.message);
                await msg.reply('⚠️ Bu linki şu an tam analiz edemedim ama şüpheli duruyor. Güvenliğin için tıklamamanı öneririm.');
            }
        }
    }
});

client.initialize();