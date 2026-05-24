## 📱 WhatsApp Hedef ID (TARGET_WHATSAPP_ID) Nasıl Bulunur?

WhatsApp, arka planda kullanıcı numaralarını doğrudan kullanmak yerine onlara özel kimlikler (ID) atar. Botun sadece hedef kişiye (örneğin annenize) cevap vermesi için bu ID'yi doğru tespit etmeniz gerekir. WhatsApp bu kimlikleri genelde iki formatta tutar:
* `905xxxxxxxx_@c.us` (Standart format)
* `xxxxxxxxxxxxxx@lid` (Bağlı kimlik formatı)

Korumak istediğiniz kişinin tam ID'sini öğrenmek için şu adımları izleyin:

### Adım Adım ID Tespiti:

1.  Projeyi klonlayıp `npm install` ile bağımlılıkları yükleyin.
2.  `.env` dosyanızı oluşturun ve şimdilik `KISI_ID` kısmını boş bırakın veya rastgele bir şey yazın.
3.  Terminalde `node guvenlik_bot.js` komutu ile botu çalıştırın ve ekrana gelen **QR kodu kendi telefonunuzla taratın**.
4.  Bot başarıyla bağlandıktan sonra, **korumak istediğiniz kişinin telefonundan sizin numaranıza herhangi bir mesaj (örn: "Selam") atmasını isteyin**.
5.  Mesaj geldiği anda, VS Code veya terminal ekranınızda şu tarz loglar göreceksiniz:

```text
-----------------------------------------
KİMDEN GELDİ: ORN:11111111111111@lid 
MESAJ İÇERİĞİ: Selam
----------------------------------------